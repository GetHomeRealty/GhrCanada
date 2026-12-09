// Guides and blog posts (same slugs as the old site, so links and rankings carry over).
// Read from the database; edited in the admin under Blog & Guides. Server-only.
import { cache } from 'react';
import { list } from './store';

export const getPosts = cache(() => list('posts').filter((p) => !p.hidden).map(({ _id, _updated, ...p }) => p));
export const getPost = (slug) => getPosts().find((p) => p.slug === slug) || null;
