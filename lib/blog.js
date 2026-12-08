// Guides and blog posts copied from the current site (same slugs, so links
// and search rankings carry over). html is cleaned to plain headings,
// paragraphs, lists and links when it was copied.
import data from './data/blog.json';

export const posts = data;
export const getPost = (slug) => posts.find((p) => p.slug === slug) || null;
