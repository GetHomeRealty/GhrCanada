# gethomerealty.ca: launch day (move from AgentRoof to our server)

Server: VPS **82.25.85.34** (same one as gethomehub.ca). Run commands over SSH as root.
DNS: **GoDaddy**. AgentRoof's server right now: **152.42.144.66**.

Leave alone on the server: `crm_node` (crm-api, crm-worker), `gethomerealty-app` (Docker), `precon-web`.
Leave alone at GoDaddy: MX, TXT (SPF, DKIM, DMARC, Zoho verification), and every agent subdomain (anand, etc.).

---

## A. 2–3 days before launch (site goes on the server, nobody sees it yet)

### 1. Check the server

```bash
node -v                  # must be 22.13 or newer (the admin's database needs it)
df -h /                  # need about 1 GB free
ss -ltnp | grep 5190     # must print nothing (port free)
certbot --version        # if "not found": apt install -y certbot
```

### 2. Get the code

Use the same GitHub login you use for `crm_node` (repo is GetHomeRealty/GhrCanada, branch main).

```bash
cd /www/wwwroot
git clone https://github.com/GetHomeRealty/GhrCanada.git gethomerealty-site
cd gethomerealty-site
```

### 3. Settings file

```bash
nano .env.production
```

```
SITE_URL=https://gethomerealty.ca
CRM_INBOUND_URL=https://gethomehub.ca/api/inbound/leads
CRM_INBOUND_SECRET=<the key from "CRM INBOUND KEY.txt">
GHR_DATA_DIR=/www/ghr-data
ADMIN_SECRET=<output of: openssl rand -hex 32>
```

`GHR_DATA_DIR` is where the admin keeps its database and uploaded photos. It sits
outside the code folder, so `git pull` and rebuilds never touch it. Create it once:
`mkdir -p /www/ghr-data`.

Do not add `SHOW_SAMPLE_LISTINGS` on the live server.

### 4. CRM side (skip if already done)

In `/www/wwwroot/crm_node/server/.env`, make sure `INBOUND_LEADS_SITES` contains `GHR Canada=<same key>`
(entries separated by `;`), then:

```bash
pm2 restart crm-api
```

### 5. Build and start

```bash
cd /www/wwwroot/gethomerealty-site
npm ci
npm run build
pm2 start npm --name ghr-site -- start
pm2 save
curl -sI http://127.0.0.1:5190 | head -1     # expect: HTTP/1.1 200 OK
```

Create the first admin login (asks for a password, at least 10 characters):

```bash
node --env-file=.env.production scripts/create-admin.mjs info@gethomerealty.ca "Your Name"
```

The `--env-file` part matters: it makes the command save the login in `/www/ghr-data`,
the same database the site uses. Without it the login lands in the wrong folder and
sign-in fails.

Then sign in at `http://127.0.0.1:5190/admin` (after launch: `https://gethomerealty.ca/admin`).
More people can be added from **Users** inside the admin. Running the same command
again for an existing e-mail resets that password.

If pm2 is not set to start on reboot for root yet: `pm2 startup`, run the line it prints, then `pm2 save`.

### 6. nginx: add the site (HTTP only for now)

Find the folder where gethomehub.ca's nginx config lives; the new file goes in the same folder:

```bash
nginx -t                                     # prints the main nginx.conf path
grep -rl "gethomehub.ca" /etc/nginx /www/server 2>/dev/null
```

If `nginx` is "command not found", use the full path shown by `ps aux | grep "nginx: master"`.

Create `gethomerealty.ca.conf` in that folder:

```nginx
server {
    listen 80;
    server_name gethomerealty.ca www.gethomerealty.ca;

    # For the SSL certificate (certbot)
    location /.well-known/acme-challenge/ { root /var/www/letsencrypt; }

    location / {
        proxy_pass http://127.0.0.1:5190;
        proxy_cache off;                     # never serve stored (old) copies of pages
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

```bash
mkdir -p /var/www/letsencrypt
nginx -t && nginx -s reload
```

Test from your PC before DNS changes (shows the new site through our server):

```powershell
curl.exe -s -H "Host: gethomerealty.ca" http://82.25.85.34/ | Select-String "<title>"
```

### 7. GoDaddy: write down the current records and lower the TTL

1. GoDaddy → **My Products → Domains → gethomerealty.ca → DNS → DNS Records**.
2. **Take a screenshot of the whole list** (this is your undo).
3. Edit the **A record `@`**: keep the value (152.42.144.66) for now, set **TTL = 600 seconds**. Save.
   Same for `www` if it is an A record.

Lower TTL means the switch on launch day spreads in about 10 minutes instead of hours.

---

## A2. Optional: open it first as new.gethomerealty.ca

This shows the new site on a real address for you and the team, while gethomerealty.ca
stays on AgentRoof. Search engines are told to stay away from it automatically, because
`SITE_URL` is not the real address. Forms on it send real leads to the CRM.

Do Part A with these differences:

1. **GoDaddy**: add one record. Type **A**, Name **`new`**, Value **82.25.85.34**, TTL 600.
   Change nothing else. Check with `nslookup new.gethomerealty.ca 8.8.8.8`.
2. **Settings file** (step A3): use `SITE_URL=https://new.gethomerealty.ca`.
3. **nginx** (step A6): name the file `new.gethomerealty.ca.conf` and use
   `server_name new.gethomerealty.ca;`. Reload nginx.
4. **Certificate**, once the nslookup shows our server:

```bash
certbot certonly --webroot -w /var/www/letsencrypt -d new.gethomerealty.ca
```

5. Replace `new.gethomerealty.ca.conf` with the https version:

```nginx
server {
    listen 80;
    server_name new.gethomerealty.ca;
    location /.well-known/acme-challenge/ { root /var/www/letsencrypt; }
    location / { return 301 https://new.gethomerealty.ca$request_uri; }
}

server {
    listen 443 ssl;
    server_name new.gethomerealty.ca;
    ssl_certificate     /etc/letsencrypt/live/new.gethomerealty.ca/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/new.gethomerealty.ca/privkey.pem;

    location / {
        proxy_pass http://127.0.0.1:5190;
        proxy_cache off;                     # never serve stored (old) copies of pages
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

```bash
nginx -t && nginx -s reload
curl -s https://new.gethomerealty.ca/robots.txt     # must show "Disallow: /"
```

**On launch day**, before Part B: change the settings file to `SITE_URL=https://gethomerealty.ca`,
then `npm run build && pm2 restart ghr-site` (the address is fixed at build time). Create
`gethomerealty.ca.conf` as in step A6, then follow Part B. Afterwards, in
`new.gethomerealty.ca.conf`, change the second block's `location /` to
`return 301 https://gethomerealty.ca$request_uri;` so the test address forwards to the real one.

---

## B. Launch day (pick a quiet time, e.g. evening)

Do these only when the PropTx feed for gethomerealty.ca is approved and live data is in the site.

### 1. Latest code on the server

```bash
cd /www/wwwroot/gethomerealty-site
git pull
npm ci
npm run build
pm2 restart ghr-site
```

### 2. GoDaddy DNS switch

In **DNS Records**:

| Type | Name | Change to | TTL |
|---|---|---|---|
| A | `@` | **82.25.85.34** (was 152.42.144.66) | 600 |
| CNAME | `www` | **`@`** (if it is an A record to AgentRoof, delete it and add this CNAME) | 600 |

Also check:
- **AAAA records** for `@` or `www`: if any point to AgentRoof, delete them (otherwise some visitors still reach AgentRoof).
- **Forwarding** (DNS page → Forwarding): must be off for the domain.
- Do **not** change MX, TXT, or other CNAME / A records (email and agent subdomains).

### 3. Wait until it points to us

```powershell
nslookup gethomerealty.ca 8.8.8.8
nslookup www.gethomerealty.ca 8.8.8.8
```

Both must show **82.25.85.34** (usually 5–15 minutes). You can also check on dnschecker.org.

### 4. SSL certificate (padlock)

Until this is done, https visitors see a certificate warning, so do it straight after step 3.

```bash
certbot certonly --webroot -w /var/www/letsencrypt -d gethomerealty.ca -d www.gethomerealty.ca
```

### 5. nginx: switch to HTTPS

Replace the whole `gethomerealty.ca.conf` with this (http → https, www → main address, site on https):

```nginx
server {
    listen 80;
    server_name gethomerealty.ca www.gethomerealty.ca;
    location /.well-known/acme-challenge/ { root /var/www/letsencrypt; }
    location / { return 301 https://gethomerealty.ca$request_uri; }
}

server {
    listen 443 ssl;
    server_name www.gethomerealty.ca;
    ssl_certificate     /etc/letsencrypt/live/gethomerealty.ca/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/gethomerealty.ca/privkey.pem;
    return 301 https://gethomerealty.ca$request_uri;
}

server {
    listen 443 ssl;
    server_name gethomerealty.ca;
    ssl_certificate     /etc/letsencrypt/live/gethomerealty.ca/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/gethomerealty.ca/privkey.pem;

    location / {
        proxy_pass http://127.0.0.1:5190;
        proxy_cache off;                     # never serve stored (old) copies of pages
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

```bash
nginx -t && nginx -s reload
```

Certificate renewal (every 90 days, automatic) must reload nginx afterwards:

```bash
mkdir -p /etc/letsencrypt/renewal-hooks/deploy
printf '#!/bin/sh\nnginx -s reload\n' > /etc/letsencrypt/renewal-hooks/deploy/reload-nginx.sh
chmod +x /etc/letsencrypt/renewal-hooks/deploy/reload-nginx.sh
certbot renew --dry-run
```

(If `nginx` needed its full path above, use that full path in the hook too.)

### 6. Check everything

- [ ] https://gethomerealty.ca and https://www.gethomerealty.ca open (www lands on the main address, padlock shows)
- [ ] http://gethomerealty.ca goes to https
- [ ] A property page, a pre-construction page, an agent profile, the calculator, the blog
- [ ] Phone view
- [ ] Send the contact form once: the lead appears in the CRM, tagged **GHR Canada**
- [ ] Email still works: send to and from info@gethomerealty.ca
- [ ] https://gethomerealty.ca/sitemap.xml and /robots.txt open
- [ ] `pm2 logs ghr-site --lines 50` shows no errors

### 7. Google

- **Search Console**: add property `gethomerealty.ca` (Domain), verify with the TXT record it gives you (adding a TXT at GoDaddy is safe), then **Sitemaps → `sitemap.xml` → Submit**.
- Google Business Profile: website stays `https://gethomerealty.ca` (no change needed).

---

## C. If something goes wrong (undo)

At GoDaddy, set the A record `@` back to **152.42.144.66** (and `www` back as in your screenshot).
Visitors are back on AgentRoof within about 10 minutes.

This only works while the AgentRoof subscription is still active, so the AgentRoof end date must be
**after** launch day (they delete the site immediately when it ends).

---

## D. After launch

- A few days later, set the TTL back to 1 hour at GoDaddy.
- Let the AgentRoof cancellation end on its date.
- Future updates to the site:

```bash
cd /www/wwwroot/gethomerealty-site && git pull && npm ci && npm run build && pm2 restart ghr-site
```

### Backups (admin data)

Everything edited in `/admin` (team, projects, blog, settings, leads, uploaded photos)
lives in `/www/ghr-data`. Copy it every night, e.g. in `crontab -e`:

```
15 3 * * * sqlite3 /www/ghr-data/site.db ".backup /www/ghr-backup/site-$(date +\%a).db" && rsync -a /www/ghr-data/uploads/ /www/ghr-backup/uploads/
```

(`apt install -y sqlite3` and `mkdir -p /www/ghr-backup` first. That keeps one copy per weekday.)
