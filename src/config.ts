// 站点的个人信息都在这里改，其他文件不用动。
export const SITE = {
  url: 'https://xf3ng.github.io',   // ← 改成你的 github.io 地址
  title: 'sec.ops',               // ← 博客名
  author: 'xf3ng',
  description: '安全运营、基础架构与排障笔记。写下来的才算真的搞懂了。',
  lang: 'zh-CN',
  github: 'https://github.com/xf3ng',
  email: '',                             // 留空则不显示
  postsPerHomePage: 12,
};

// 关于页的证书列表，按需增删。
export const CERTS = [
  { name: 'OSCP', org: 'OffSec' },
  { name: 'CISSP', org: 'ISC2' },
  { name: 'HTB CDSA', org: 'Hack The Box' },
  { name: 'AWS SAA', org: 'Amazon Web Services' },
  { name: 'HCIP', org: 'Huawei' },
];

// Giscus 评论（可选）：在 https://giscus.app 生成参数后填入，repo 留空则不加载评论。
export const GISCUS = {
  repo: '',          // 'your-name/your-name.github.io'
  repoId: '',
  category: 'Announcements',
  categoryId: '',
};
