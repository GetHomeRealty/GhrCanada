// What the admin can edit, and how each form looks. Every collection here gets a list page
// (/admin/c/<key>) and an edit form (/admin/c/<key>/<id>) built from its fields.
//
// Field types: text, textarea, number, email, url, select, html (rich text), paragraphs
// (one paragraph per blank-line-separated block), checkbox, photo (a named picture the
// pages look up with media(name)), cover (a picture whose address is stored on the item).
// `name` may contain a dot for nested values, e.g. 'social.facebook'.
import { slugify } from '../format';

const hidden = { name: 'hidden', label: 'Hide from the website', type: 'checkbox', help: 'Keeps it here without showing it on the site.' };

export const collections = {
  team: {
    label: 'Team members',
    singular: 'agent',
    group: 'People',
    title: (d) => d.name,
    subtitle: (d) => [d.role, d.email].filter(Boolean).join(' · '),
    photo: (d) => d.slug && `team-${d.slug}`,
    search: ['name', 'role', 'email', 'phone'],
    public: (d) => `/profile/${d.slug}`,
    fields: [
      { name: 'name', label: 'Full name', type: 'text', required: true },
      { name: 'slug', label: 'Web address', type: 'text', prefix: '/profile/', help: 'Leave empty to make it from the name. Changing it changes the agent page address.', auto: (d) => slugify(d.name || '') },
      { name: 'role', label: 'Title / role', type: 'text', suggest: 'roles', placeholder: 'Sales Representative' },
      { name: 'email', label: 'E-mail', type: 'email' },
      { name: 'phone', label: 'Phone', type: 'text', placeholder: '+1 (416) 555-0123' },
      { name: 'photo', label: 'Photo', type: 'photo', media: (d) => d.slug && `team-${d.slug}`, help: 'Portrait, at least 600 × 750 px.' },
      { name: 'bio', label: 'Biography', type: 'paragraphs', rows: 12, help: 'Leave an empty line between paragraphs.' },
      { name: 'social.facebook', label: 'Facebook', type: 'url' },
      { name: 'social.instagram', label: 'Instagram', type: 'url' },
      { name: 'social.linkedin', label: 'LinkedIn', type: 'url' },
      { name: 'social.youtube', label: 'YouTube', type: 'url' },
      hidden,
    ],
  },

  testimonials: {
    label: 'Testimonials',
    singular: 'review',
    group: 'People',
    newOnTop: true,
    title: (d) => d.name,
    subtitle: (d) => [d.stars && '★'.repeat(d.stars), d.agent && `for ${d.agent}`, (d.text || '').slice(0, 100)].filter(Boolean).join(' · '),
    search: ['name', 'text', 'agent', 'email'],
    public: () => '/testimonials',
    fields: [
      { name: 'name', label: 'Client name', type: 'text', required: true },
      { name: 'text', label: 'Review', type: 'textarea', rows: 8, required: true },
      { name: 'agent', label: 'Agent they worked with', type: 'text' },
      { name: 'source', label: 'Source', type: 'select', options: ['Google', 'Website', 'Facebook', 'Other'], help: 'Shown on the home page review cards. Empty = Google for older reviews, Website for ones sent through the site.' },
      { name: 'stars', label: 'Stars', type: 'select', options: ['5', '4', '3', '2', '1'], help: 'From the review form. Shown on the home page cards.' },
      { name: 'email', label: "Client's e-mail", type: 'email', help: 'Never shown on the website.' },
      { name: 'cover', label: 'Photo (optional)', type: 'cover', help: 'Shown on the card. Without one, a standard picture is used.' },
      hidden,
    ],
  },

  precon: {
    label: 'Pre-construction',
    singular: 'project',
    group: 'Listings',
    newOnTop: true,
    title: (d) => d.name,
    subtitle: (d) => [d.city, d.type, d.builder].filter(Boolean).join(' · '),
    photo: (d) => d.code && `precon-${d.code}`,
    search: ['name', 'city', 'area', 'builder', 'code'],
    public: (d) => `/featured-pre-construction-details/${d.slug}`,
    fields: [
      { name: 'name', label: 'Project name', type: 'text', required: true },
      { name: 'code', label: 'Project code', type: 'text', required: true, placeholder: 'ap00263', help: 'Unique. Used in the web address and photo names.' },
      { name: 'slug', label: 'Web address', type: 'text', prefix: '/featured-pre-construction-details/', help: 'Leave empty to make it from the name, city and code.', auto: (d) => `${slugify((d.name || '').replace('@', 'at'))}-${slugify(d.city || '')}-${d.code || ''}` },
      { name: 'builder', label: 'Builder', type: 'text' },
      { name: 'type', label: 'Home type', type: 'select', options: ['Townhouse', 'Single Family Home', 'Condo / Apt', 'Semi-Detached', 'Stacked Townhouse', 'Commercial'] },
      { name: 'area', label: 'Street / intersection', type: 'text' },
      { name: 'city', label: 'City', type: 'text', required: true },
      { name: 'address', label: 'Full address', type: 'text', help: 'Leave empty to use "street, city, ON".', auto: (d) => `${d.area || ''}, ${d.city || ''}, ON` },
      { name: 'rooms', label: 'Bedrooms', type: 'text', placeholder: '2-4' },
      { name: 'sqft', label: 'Size (sq ft)', type: 'text', placeholder: '1450 - 1800' },
      { name: 'from', label: 'Price from ($)', type: 'number', required: true },
      { name: 'to', label: 'Price to ($)', type: 'number' },
      { name: 'year', label: 'Est. completion year', type: 'number' },
      { name: 'photo', label: 'Main photo', type: 'photo', media: (d) => d.code && `precon-${d.code}` },
      { name: 'photo2', label: 'Photo 2', type: 'photo', media: (d) => d.code && `precon-${d.code}-2` },
      { name: 'photo3', label: 'Photo 3', type: 'photo', media: (d) => d.code && `precon-${d.code}-3` },
      hidden,
    ],
  },

  posts: {
    label: 'Blog & guides',
    singular: 'post',
    group: 'Content',
    newOnTop: true,
    title: (d) => d.title,
    subtitle: (d) => `/blog/${d.slug}`,
    search: ['title', 'slug', 'description'],
    public: (d) => `/blog/${d.slug}`,
    fields: [
      { name: 'title', label: 'Title', type: 'text', required: true },
      { name: 'slug', label: 'Web address', type: 'text', prefix: '/blog/', help: 'Leave empty to make it from the title. Changing it on an old post breaks links to it.', auto: (d) => slugify(d.title || '') },
      { name: 'metaTitle', label: 'Search title (Google)', type: 'text', help: 'About 60 characters. Empty = the title.' },
      { name: 'description', label: 'Search description (Google)', type: 'textarea', rows: 3, help: 'About 155 characters.' },
      { name: 'keywords', label: 'Keywords', type: 'text', help: 'Optional, separate with commas, e.g. first time buyer Mississauga, RRSP home buyers plan.' },
      { name: 'image', label: 'Share picture (Facebook, WhatsApp)', type: 'cover', help: 'Optional. Shown when the post is shared. 1200 × 630 works best.' },
      { name: 'html', label: 'Article', type: 'html' },
      hidden,
    ],
  },

  videos: {
    label: 'Featured videos',
    singular: 'video',
    group: 'Content',
    newOnTop: true,
    title: (d) => d.title,
    subtitle: (d) => `youtube.com/watch?v=${d.id}`,
    thumb: (d) => d.id && `https://i.ytimg.com/vi/${d.id}/mqdefault.jpg`,
    search: ['title', 'id'],
    public: () => '/featured-videos',
    fields: [
      { name: 'id', label: 'YouTube link or video ID', type: 'youtube', required: true, placeholder: 'https://www.youtube.com/watch?v=…' },
      { name: 'title', label: 'Title', type: 'text', required: true },
      hidden,
    ],
  },

  reviewVideos: {
    label: 'Review videos',
    singular: 'review video',
    group: 'Content',
    newOnTop: true,
    title: (d) => d.name,
    subtitle: (d) => [d.video ? 'Uploaded video' : d.instagram ? 'Instagram reel' : 'No video yet', d.title || d.caption].filter(Boolean).join(' · '),
    thumb: (d) => d.poster || null,
    search: ['name', 'caption', 'agent'],
    public: () => '/#videos',
    fields: [
      { name: 'name', label: 'Client name', type: 'text', required: true, placeholder: 'e.g. Priya & Arjun K.' },
      { name: 'role', label: 'Who they are', type: 'text', placeholder: 'e.g. First-time Home Buyers', help: 'Shown under the name.' },
      { name: 'title', label: 'Headline', type: 'text', placeholder: 'e.g. Happy clients, happy homes' },
      { name: 'caption', label: 'Small line under the headline', type: 'text', placeholder: 'e.g. First home in Milton' },
      { name: 'quote', label: "Client's words (real quote only)", type: 'textarea', rows: 3, help: 'Optional. Only what the client actually said or wrote. Leave empty if you have no quote.' },
      { name: 'stars', label: 'Stars', type: 'select', options: ['5', '4', '3'], help: 'Optional. Only if the client gave this rating (e.g. their Google review).' },
      { name: 'agent', label: 'Agent', type: 'text', help: 'Optional. Shown as "with <agent>".' },
      { name: 'video', label: 'Video file', type: 'video', help: 'Upload the MP4/MOV (up to 90 MB). Instagram story videos: open the story in Instagram (Your activity > Archive, or the highlight), tap ⋯ > Save/Download, then upload it here. Portrait (9:16) looks best.' },
      { name: 'instagram', label: 'Or an Instagram reel link', type: 'url', placeholder: 'https://www.instagram.com/reel/…', help: 'Used only when no video file is uploaded. The reel plays inside the site.' },
      { name: 'poster', label: 'Cover picture (optional)', type: 'cover', help: 'The picture on the card (wide, 16:9 works best). Without one, the first frame is used.' },
      { name: 'avatar', label: 'Client photo (optional)', type: 'cover', help: 'Small round photo next to the name. Without one, the cover picture is used.' },
      hidden,
    ],
    validate: (d, fd) => {
      const file = fd.get('file__video');
      const hasFile = (file && file.size) || d.video;
      if (!hasFile && !d.instagram) return { video: 'Upload a video file or add an Instagram reel link.' };
      if (d.instagram && !/instagram\.com\/(reel|reels|p|tv)\/[A-Za-z0-9_-]+/.test(d.instagram)) return { instagram: 'Paste the link of an Instagram reel or post (instagram.com/reel/…).' };
      return null;
    },
  },

  pages: {
    label: 'Legal pages',
    singular: 'page',
    group: 'Content',
    fixed: true, // the three pages exist; no adding or deleting
    title: (d) => d.title,
    subtitle: (d) => `/${d.slug}`,
    public: (d) => `/${d.slug}`,
    fields: [
      { name: 'title', label: 'Name in the admin', type: 'text', required: true },
      { name: 'html', label: 'Page text', type: 'html' },
    ],
  },

  neighbourhoods: {
    label: 'Neighbourhoods',
    singular: 'neighbourhood',
    group: 'Home page',
    title: (d) => d.name,
    photo: (d) => d.name && `hood-${slugify(d.name)}`,
    public: () => '/',
    fields: [
      { name: 'name', label: 'City / area', type: 'text', required: true },
      { name: 'photo', label: 'Photo', type: 'photo', media: (d) => d.name && `hood-${slugify(d.name)}` },
      hidden,
    ],
  },

  numbers: {
    label: 'Key numbers',
    singular: 'number',
    group: 'Home page',
    title: (d) => `${d.value} ${d.label}`,
    subtitle: () => 'Numbers Speaks (About, Franchise) and the home page stats',
    public: () => '/about',
    fields: [
      { name: 'value', label: 'Figure', type: 'text', required: true, placeholder: '1500+' },
      { name: 'label', label: 'Label', type: 'text', required: true, placeholder: 'Happy Clients', help: '"Happy Clients" also feeds the home page badge.' },
      { name: 'icon', label: 'Icon', type: 'select', options: ['money', 'shop', 'people', 'roi', 'map', 'home'] },
      hidden,
    ],
  },
};

// Brokerage details (admin > Settings). Stored as the 'settings/site' item.
export const settingsFields = [
  { section: 'Brokerage' },
  { name: 'name', label: 'Brokerage name', type: 'text', required: true },
  { name: 'legalName', label: 'Legal name', type: 'text' },
  { name: 'tagline', label: 'Tagline (under the logo)', type: 'text' },
  { section: 'Contact' },
  { name: 'phone', label: 'Office phone', type: 'text', required: true },
  { name: 'mobile', label: 'Mobile / WhatsApp number', type: 'text' },
  { name: 'whatsapp', label: 'WhatsApp link', type: 'url', placeholder: 'https://wa.me/16477831851' },
  { name: 'email', label: 'E-mail', type: 'email', required: true },
  { name: 'emailLabel', label: 'E-mail as shown on the site', type: 'text', placeholder: 'info@GetHomeRealty.ca' },
  { section: 'Office address' },
  { name: 'address.street', label: 'Street and unit', type: 'text' },
  { name: 'address.city', label: 'City', type: 'text' },
  { name: 'address.region', label: 'Province', type: 'text' },
  { name: 'address.postal', label: 'Postal code', type: 'text' },
  { section: 'Social media' },
  { name: 'social.facebook', label: 'Facebook', type: 'url' },
  { name: 'social.instagram', label: 'Instagram', type: 'url' },
  { name: 'social.linkedin', label: 'LinkedIn', type: 'url' },
  { name: 'social.youtube', label: 'YouTube', type: 'url' },
  { section: 'Home page badge' },
  { name: 'years', label: 'Years of experience', type: 'text', placeholder: '10+' },
  { name: 'rating.score', label: 'Google rating', type: 'number', step: '0.1', help: 'Empty hides the rating.' },
  { name: 'rating.count', label: 'Number of Google reviews', type: 'number' },
  { section: 'SEO (Google)' },
  { name: 'seo.keywords', label: 'Website keywords', type: 'textarea', rows: 4, help: 'Separate with commas. Used on every page; each page also adds its own. Empty = the built-in list.' },
  { name: 'seo.google', label: 'Google Search Console code', type: 'text', placeholder: 'e.g. 3xYz…', help: 'Only the code from the "HTML tag" verification option (content="…").' },
  { name: 'seo.bing', label: 'Bing Webmaster code', type: 'text', help: 'Optional. The content="…" code from Bing.' },
  { section: 'Links' },
  { name: 'crmLogin', label: 'CRM login link ("Log in" button)', type: 'url' },
];

// Picture slots used around the site (admin > Media). Agents, projects and neighbourhoods
// have their photos on their own edit pages.
export const mediaSlots = [
  ['logo', 'Logo (header and footer)'],
  ['our-team-banner', 'Our Team page banner'],
  ['careers', 'Careers page photo'],
  ['team-bg', 'Team section background / Home staging'],
  ['numbers-speak', 'Numbers Speaks banner'],
  ['reviews-house', 'Reviews section picture'],
  ['why-join', 'Join Us: why join'],
  ['staging', 'Staging services'],
  ['social-1', 'Footer photo tile 1'],
  ['social-2', 'Footer photo tile 2'],
  ['tile-home-worth', 'Tools band: Home worth'],
  ['tile-neighbourhood-alerts', 'Tools band: Neighbourhood alerts'],
  ['tile-new-listing-alerts', 'Tools band: New listing alerts'],
  ['tile-map-search', 'Tools band: Map search'],
];
