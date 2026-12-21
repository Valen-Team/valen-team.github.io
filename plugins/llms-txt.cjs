// Markdown copies of documentation and posts, plus llms.txt indexes, for coding agents.
const {mkdirSync, readFileSync, writeFileSync} = require('node:fs');
const {dirname, extname, join} = require('node:path');

const LANGUAGES = {'.py': 'python', '.js': 'javascript', '.mjs': 'javascript', '.ts': 'typescript', '.json': 'json', '.sh': 'bash'};

function toMarkdown(raw, {title, url, siteDir, zh}) {
  let body = raw.replace(/^---\n[\s\S]*?\n---\n/, '');
  const sources = {};
  body = body.replace(/^import\s+(\w+)\s+from\s+'@site\/([^'?]+)\?cookbook-source';\n/gm, (_, name, path) => {
    sources[name] = {code: readFileSync(join(siteDir, path), 'utf8').trimEnd(), language: LANGUAGES[extname(path)] || ''};
    return '';
  });
  body = body.replace(/^import\s[^\n]*\n/gm, '');
  body = body.replace(/^[ \t]*(?:<!--\s*truncate\s*-->|\{\/\*\s*truncate\s*\*\/\})[ \t]*\n/gm, '');
  body = body.replace(/<CodeBlock\b([^>]*)>\{(\w+)\}<\/CodeBlock>/g, (match, attrs, name) => {
    const source = sources[name];
    if (!source) return match;
    const titleAttr = /title="([^"]+)"/.exec(attrs);
    return `${titleAttr ? `\`${titleAttr[1]}\`:\n\n` : ''}\`\`\`${source.language}\n${source.code}\n\`\`\``;
  });
  body = body.replace(/^[ \t]*<TabItem\b[^>]*label="([^"]+)"[^>]*>[ \t]*$/gm, '\n**$1**\n');
  body = body.replace(/^[ \t]*<\/?(Tabs|TabItem|Steps|Cards|Symptoms)\b[^>]*>[ \t]*$/gm, '');
  // Cards become a link list, a themed image its light variant.
  body = body.replace(/^[ \t]*<Card\b([^>]*?)\s*(?:\/>|>(.*?)<\/Card>)[ \t]*$/gm, (_, attrs, text) =>
    `- [${/title="([^"]+)"/.exec(attrs)[1]}](${/href="([^"]+)"/.exec(attrs)[1]})${text ? `: ${text}` : ''}`);
  // Callouts become GitHub alerts.
  const alerts = {note: 'NOTE', info: 'NOTE', tip: 'TIP', warning: 'WARNING', danger: 'CAUTION', caution: 'CAUTION'};
  body = body.replace(/^:::(\w+)(?:\[([^\]]*)\])?[ \t]*\n([\s\S]*?)\n:::[ \t]*$/gm, (_, type, title, text) =>
    [`> [!${alerts[type]}]`, ...(title ? [`> **${title}**`] : []), ...text.split('\n').map(line => line ? `> ${line}` : '>')].join('\n'));
  body = body.replace(/^[ \t]*<ThemedImage\b[^>]*?alt="([^"]*)"[^>]*?light:\s*'([^']+)'[^>]*\/>[ \t]*$/gm, '![$1]($2)');
  body = body.replace(/^[ \t]*<[A-Z]\w*\b[^>]*\/>[ \t]*$/gm, zh ? `\n[在网页中查看交互内容](${url})。` : `\n[View the interactive content on the website](${url}).`);
  body = body.replace(/\]\((\/(?:zh-Hans\/)?(?:docs|cookbook|roller|open-skydive|(?:blogs|news|release)\/[^)#\s/]+)(?:\/[^)#\s]*?)?)\/(#[^)\s]*)?\)/g, (_, path, hash = '') => `](${path}.md${hash})`);
  body = body.replace(/\]\(\.\.\/([\w-]+)\/(#[^)\s]*)?\)/g, (_, slug, hash = '') => `](./${slug}.md${hash})`);
  body = body.replace(/\]\(pathname:\/\//g, '](');
  body = body.replace(/\n{3,}/g, '\n\n').trim();
  if (!/^# /m.test(body.split('\n').find(line => line.trim()) || '')) body = `# ${title}\n\n${body}`;
  return `${body}\n`;
}

module.exports = function llmsTxt(context) {
  const {siteDir, baseUrl, siteConfig, i18n} = context;
  const site = siteConfig.url.replace(/\/$/, '');
  const zh = i18n.currentLocale === 'zh-Hans';
  let pages = [];
  return {
    name: 'llms-txt',
    async allContentLoaded({allContent}) {
      pages = [];
      for (const [pluginId, content] of Object.entries(allContent['docusaurus-plugin-content-docs'] || {})) {
        for (const doc of content.loadedVersions.flatMap(version => version.docs)) {
          const route = doc.permalink.slice(baseUrl.length).replace(/\/$/, '');
          pages.push({section: pluginId === 'cookbook' || pluginId === 'roller' || pluginId === 'open-skydive' ? pluginId : 'docs', title: doc.title, description: doc.description,
            source: doc.source.replace(/^@site/, siteDir), url: `${site}${doc.permalink.replace(/\/?$/, '/')}`, mdPath: `${route}.md`});
        }
      }
      for (const [pluginId, blog] of Object.entries(allContent['docusaurus-plugin-content-blog'])) for (const {metadata: post} of blog.blogPosts) {
        if (post.unlisted) continue;
        pages.push({section: pluginId === 'default' ? 'news' : pluginId, title: post.title, description: post.description, source: post.source.replace(/^@site/, siteDir),
          url: `${site}${post.permalink}`, mdPath: `${post.permalink.slice(baseUrl.length).replace(/\/$/, '')}.md`});
      }
      pages.sort((a, b) => a.mdPath.localeCompare(b.mdPath));
    },
    async postBuild({outDir}) {
      const full = [];
      for (const page of pages) {
        const markdown = toMarkdown(readFileSync(page.source, 'utf8'), {title: page.title, url: page.url, siteDir, zh});
        const file = join(outDir, page.mdPath);
        mkdirSync(dirname(file), {recursive: true});
        writeFileSync(file, markdown);
        full.push(`<!-- ${site}${baseUrl}${page.mdPath} -->\n${markdown}`);
      }
      const entry = page => `- [${page.title}](${site}${baseUrl}${page.mdPath})${page.description ? `: ${page.description}` : ''}`;
      const index = zh ? [
        '# Valen', '',
        '> Valen（万澜）是多模态 System One 决策模型：输入文本、图像和视频，对你提供的候选项返回结构化概率。', '',
        '文档、教程、技术博客、动态和发布说明都有 Markdown 版本。将页面地址末尾的 `/` 换成 `.md` 即可访问。', '',
        '## API', '',
        `- [OpenAPI 规格](${site}/openapi.json)：System One、Decisions 和 List Models 的请求与响应结构`,
        `- [Agent skill](https://github.com/Valen-Team/skills)：给编程 agent 用的 Valen 集成方法`, '',
        '## 文档', '', ...pages.filter(page => page.section === 'docs').map(entry), '',
        '## 教程', '', ...pages.filter(page => page.section === 'cookbook').map(entry), '',
        '## Roller', '', '> Roller 在一次性 Docker 容器中运行可调用工具的 Agent，采集轨迹、完成 Benchmark 评分并导出 SFT 数据。', '',
        ...pages.filter(page => page.section === 'roller').map(entry), '',
        '## Open Skydive', '', '> Open Skydive 是支持本地语音识别、OCR 与视觉引导的可打断桌面 Agent，可用语音或文字指挥桌面操作。', '',
        ...pages.filter(page => page.section === 'open-skydive').map(entry), '',
        '## 技术博客', '', ...pages.filter(page => page.section === 'blogs').map(entry), '',
        '## 动态', '', ...pages.filter(page => page.section === 'news').map(entry), '',
        '## 发布', '', ...pages.filter(page => page.section === 'release').map(entry), '',
        '## 可选', '', `- [全部页面合集](${site}${baseUrl}llms-full.txt)`, '',
      ] : [
        '# Valen', '',
        '> Valen is a multimodal System One decision model. Text, images and video in; structured probabilities over the candidates you supply out.', '',
        'For the Markdown version of a guide, cookbook, blog post, news item or release, replace the trailing `/` in its URL with `.md`.', '',
        '## API', '',
        `- [OpenAPI spec](${site}/openapi.json): request and response schemas for System One, Decisions and List Models`,
        `- [Agent skill](https://github.com/Valen-Team/skills): integration craft for coding agents`, '',
        '## Docs', '', ...pages.filter(page => page.section === 'docs').map(entry), '',
        '## Cookbook', '', ...pages.filter(page => page.section === 'cookbook').map(entry), '',
        '## Roller', '', '> Roller runs tool-using agents in disposable Docker containers, collects their trajectories, grades benchmark tasks and exports SFT data.', '',
        ...pages.filter(page => page.section === 'roller').map(entry), '',
        '## Open Skydive', '', '> Open Skydive is an interruptible desktop agent with local speech recognition, OCR and visual guidance.', '',
        ...pages.filter(page => page.section === 'open-skydive').map(entry), '',
        '## Blogs', '', ...pages.filter(page => page.section === 'blogs').map(entry), '',
        '## News', '', ...pages.filter(page => page.section === 'news').map(entry), '',
        '## Releases', '', ...pages.filter(page => page.section === 'release').map(entry), '',
        '## Optional', '', `- [All pages in one file](${site}${baseUrl}llms-full.txt)`, '',
        '简体中文版本：https://valen-team.github.io/zh-Hans/llms.txt', '',
      ];
      writeFileSync(join(outDir, 'llms.txt'), index.join('\n'));
      writeFileSync(join(outDir, 'llms-full.txt'), full.join('\n'));
    },
  };
};
