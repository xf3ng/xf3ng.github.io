import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;

/** 已发布文章，新的在前。草稿在 `npm run dev` 时可见，构建时排除。 */
export async function getPosts(): Promise<Post[]> {
  const all = await getCollection('posts', ({ data }) => import.meta.env.DEV || !data.draft);
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export function fmtDate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

/** 中文按 400 字/分钟，英文按 200 词/分钟，代码块按一半速度估算。 */
export function readingMinutes(body = ''): number {
  const code = (body.match(/```[\s\S]*?```/g) || []).join('\n');
  const prose = body.replace(/```[\s\S]*?```/g, '');
  const count = (s: string) => {
    const cjk = (s.match(/[\u4e00-\u9fff]/g) || []).length;
    const words = (s.replace(/[\u4e00-\u9fff]/g, ' ').match(/[A-Za-z0-9_]+/g) || []).length;
    return cjk / 400 + words / 200;
  };
  return Math.max(1, Math.round(count(prose) + count(code) * 2));
}

export function tagCounts(posts: Post[]): [string, number][] {
  const m = new Map<string, number>();
  for (const p of posts) for (const t of p.data.tags) m.set(t, (m.get(t) || 0) + 1);
  return [...m.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
}

export const tagSlug = (t: string) => encodeURIComponent(t.toLowerCase().replace(/\s+/g, '-'));
