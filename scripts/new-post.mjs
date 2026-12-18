// 用法：npm run new -- "文章标题" [英文-slug]
import { writeFileSync, existsSync, mkdirSync } from 'node:fs';

const title = process.argv[2];
if (!title) {
  console.error('用法：npm run new -- "文章标题" [英文-slug]');
  process.exit(1);
}
const now = new Date();
const date = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
const slug =
  process.argv[3] ||
  title.toLowerCase().replace(/[^a-z0-9\u4e00-\u9fff]+/g, '-').replace(/^-|-$/g, '') ||
  'untitled';

const dir = 'src/content/posts';
mkdirSync(dir, { recursive: true });
const file = `${dir}/${date}-${slug}.md`;
if (existsSync(file)) {
  console.error(`已存在：${file}`);
  process.exit(1);
}
writeFileSync(
  file,
  `---\ntitle: ${JSON.stringify(title)}\ndate: ${date}\ndescription: ""\ntags: []\ndraft: true\n---\n\n`
);
console.log(`已创建 ${file}`);
