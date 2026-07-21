import rss from '@astrojs/rss';
import { getPublishedPosts, postHref } from '../lib/posts';
import { SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from '../consts';

/** @param {import('astro').APIContext} context */
export async function GET(context) {
  const posts = await getPublishedPosts();

  return rss({
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    site: context.site ?? SITE_URL,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: postHref(post),
    })),
  });
}
