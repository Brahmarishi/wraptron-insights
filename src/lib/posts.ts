import type { CollectionEntry } from 'astro:content';
import { getCollection } from 'astro:content';

export type Post = CollectionEntry<'posts'>;

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

export async function getPublishedPosts(): Promise<Post[]> {
  const posts = await getCollection('posts', ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export function postHref(post: Post): string {
  return `/insights/${post.id}`;
}

export function getRelatedPosts(post: Post, all: Post[], limit = 3): Post[] {
  const tagSet = new Set(post.data.tags.map((t) => t.toLowerCase()));
  return all
    .filter((p) => p.id !== post.id)
    .map((p) => {
      let score = 0;
      if (p.data.category === post.data.category) score += 2;
      for (const tag of p.data.tags) {
        if (tagSet.has(tag.toLowerCase())) score += 1;
      }
      return { post: p, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || b.post.data.pubDate.valueOf() - a.post.data.pubDate.valueOf())
    .slice(0, limit)
    .map((x) => x.post);
}

export function uniqueCategories(posts: Post[]): string[] {
  return [...new Set(posts.map((p) => p.data.category))].sort();
}

export function uniqueTags(posts: Post[]): string[] {
  return [...new Set(posts.flatMap((p) => p.data.tags))].sort((a, b) =>
    a.localeCompare(b),
  );
}
