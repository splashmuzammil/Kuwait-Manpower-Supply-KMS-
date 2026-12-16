import { BLOG_POSTS, type BlogPost } from './content';
import { WORKER_BLOG_POSTS } from './workerContent';

export type BlogAudience = 'companies' | 'workers';

export interface BlogArticle extends BlogPost {
  audience: BlogAudience;
}

/**
 * Centralized Blog Registry for Kuwait Manpower Supply (KMS).
 *
 * To publish a new blog post regularly:
 * 1. Add a new object to `CUSTOM_BLOG_POSTS` below with a unique `id`, `slug`,
 *    `publishedDate` ("YYYY-MM-DD"), `audience` ("companies" | "workers"),
 *    `category` ("Hiring Guides" | "Labor Law" | "Operations"), and EN/AR content.
 * 2. Posts are automatically sorted newest-first, promoted to the featured hero
 *    spot on `/blog`, paginated cleanly, and given their own `/blog/<slug>` URL
 *    with automatic SEO title, meta description, and BlogPosting JSON-LD.
 */
const CUSTOM_BLOG_POSTS: BlogArticle[] = [];

const COMPANY_ARTICLES: BlogArticle[] = BLOG_POSTS.map((post) => ({
  ...post,
  audience: 'companies',
}));

const WORKER_ARTICLES: BlogArticle[] = WORKER_BLOG_POSTS.map((post) => ({
  ...post,
  audience: 'workers',
}));

export const ALL_BLOG_ARTICLES: BlogArticle[] = [
  ...CUSTOM_BLOG_POSTS,
  ...COMPANY_ARTICLES,
  ...WORKER_ARTICLES,
].sort((a, b) => b.publishedDate.localeCompare(a.publishedDate));

export function getArticleBySlug(slug: string): BlogArticle | null {
  return ALL_BLOG_ARTICLES.find((post) => post.slug === slug) ?? null;
}
