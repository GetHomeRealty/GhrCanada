# gethomerealty.ca: new main website

Next.js 16 site that replaces the AgentRoof-hosted gethomerealty.ca. Pages are
rendered on the server, so search engines see full content.

## Run it

```
npm install
npm run dev        # http://localhost:5190
npm run build && npm start
```

Copy `.env.example` to `.env.local` and fill in `CRM_INBOUND_SECRET` to send
form leads to the CRM. In development a missing key only logs the lead; on the
live site the form tells the visitor to call instead.

The CRM (gethomehub.ca) gives each website its own key. This site's key must
also be on the CRM server, in `INBOUND_LEADS_SITES`, as `GHR Canada=<key>`
(entries separated by `;`). Leads then arrive as unassigned brokerage leads,
Lead Source "Website", tagged **GHR Canada**.

## Admin (website backend)

Private area at `/admin` to edit the site without code: team members,
testimonials, pre-construction projects, blog posts, featured videos, legal
pages, neighbourhoods, key numbers, brokerage settings (phone, address, social
links, badge), site pictures, and the **leads inbox** (every form submission is
saved here first, then sent to the CRM; failed ones can be resent). Changes show
on the site right away.

- Needs Node **22.13+** (uses the built-in `node:sqlite`).
- Data lives in `.data/` (or `GHR_DATA_DIR`): `site.db` plus `uploads/`. It is
  filled from the built-in content on first start. Not in git; back it up.
- First login: `node scripts/create-admin.mjs you@example.com "Your Name"`
  (add `--editor` for a non-admin). Admins can add users and reset passwords
  under **Users**; editors can't manage users or delete leads.
- Set `ADMIN_SECRET` (random, 32+ chars) on the live server.
- Still edited in code: page wording/marketing copy, the menu, the home hero
  film captions. MLS® listings and open houses come from the PropTx feed.

## Photos and video

Drop files into `public/images/` with these names (`.webp`, `.jpg` or `.png`;
the hero video as `.mp4`). Each one replaces its placeholder automatically.

| File name | Where it shows |
|---|---|
| `logo` | Header, hero "WE ARE" strip, footer |
| `hero.mp4` (or `hero.jpg`) | Full-screen homepage hero |
| `tile-home-worth`, `tile-neighbourhood-alerts`, `tile-new-listing-alerts`, `tile-map-search` | Black tools band under the hero |
| `precon-ap00262` (etc., by project code) | Pre-construction cards |
| `reviews-house` | Picture beside the reviews |
| `hood-toronto`, `hood-kitchener`, … (city name, lowercase) | Featured Neighbourhoods grid |
| `team-bg`, `team-ramesh-gollu`, `team-raghu-juluri`, `team-anand-pericherla`, `team-sridevi-kallapally` | Our Team section |
| `why-join`, `staging`, `social-1`, `social-2` | Why join us, Staging Services, footer photo tiles |

## Before launch

- [ ] **Logo:** put the real logo at `public/logo.png` (the header uses it automatically).
- [ ] **Office address:** check in Admin → Settings.
- [ ] **Social links:** real profile URLs in Admin → Settings.
- [ ] **MLS® data:** after PropTx approves the IDX/VOW agreement for gethomerealty.ca, replace `allListings()` in `lib/listings.js` with the PostgreSQL/RESO query and set `DATA_SOURCE = 'live'`.
- [ ] **Content from AgentRoof export:** pre-construction projects and photos, real reviews (with permission), team bios and photos (`lib/content.js`), blog posts with the same slugs (`lib/blog.js`):
  telugu-realtors-in-toronto, telugu-realtors-in-mississauga, your-trusted-telugu-realtors-in-durham,
  get-home-realty-trusted-telugu-realtors-in-milton, find-the-best-telugu-realtors-near-you-get-home-realty,
  get-home-realty-your-trusted-telugu-brokerage-in-toronto, your-trusted-indian-real-estate-brokerage-in-toronto,
  first-time-buyers, rrsp-home-buyers-plan, mortgage-for-your-home, gsthst-new-housing-rebate.
- [ ] **Legal:** have the privacy policy and terms reviewed.
- [ ] **CRM:** add `GHR Canada=<key>` to `INBOUND_LEADS_SITES` on the CRM server, set `CRM_INBOUND_SECRET` on the host, then send one test form.
- [ ] **Staging:** run with `SITE_URL=https://<staging address>` so robots.txt blocks indexing.

## Not built yet (phase 2–3)

Map search, real listing photos, saved searches, sold data behind registration
(needs VOW), market report and news pages, featured videos, Google Translate,
reCAPTCHA (a hidden spam-trap field and a per-IP limit are in place).

## URLs

Kept the same as the old site where possible (`/properties`, `/property-details/...`,
`/featured-pre-construction-details/...`, `/profile/...`, `/calculator/...`, alerts,
contact, about). Old pages that changed are redirected in `next.config.mjs`.
