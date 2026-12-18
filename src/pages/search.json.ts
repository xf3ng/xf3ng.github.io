import { getPosts, fmtDate } from '../lib/posts';

// 构建时生成搜索索引，搜索页在浏览器里加载它。文章上千篇之前都够用。
export async function GET() {
  const posts = await getPosts();
  const index = posts.map((p) => ({
    t: p.data.title,
    u: `/posts/${p.id}/`,
    d: fmtDate(p.data.date),
    g: p.data.tags,
    s: p.data.description,
    b: (p.body || '')
      .replace(/```[\s\S]*?```/g, ' ')
      .replace(/[#>*_`\[\]()!|-]+/g, ' ')
      .replace(/\s+/g, ' ')
      .slice(0, 6000),
  }));
  return new Response(JSON.stringify(index), { headers: { 'Content-Type': 'application/json' } });
}
