import rss from '@astrojs/rss';
import { SITE } from '../config';
import { getPosts } from '../lib/posts';

export async function GET(context: { site: URL }) {
  const posts = await getPosts();
  return rss({
    title: SITE.title,
    description: SITE.description,
    site: context.site,
    items: posts.map((p) => ({
      title: p.data.title,
      pubDate: p.data.date,
      description: p.data.description,
      categories: p.data.tags,
      link: `/posts/${p.id}/`,
    })),
    customData: `<language>zh-cn</language>`,
  });
}
