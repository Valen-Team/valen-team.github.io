// Posts keep their original permalinks. Each product has its own indexes, tags and feeds.
const {copyFileSync, existsSync, mkdirSync, writeFileSync} = require('node:fs');
const {join} = require('node:path');
const {Feed} = require('feed');

const sites = {
  valen: ['Valen', 'Python SDK', 'JavaScript SDK', 'GGUF runtime', 'Valen for Dify'],
  skydive: ['Skydive', 'Valen Skydive', 'Open Skydive'],
  roller: ['Roller'],
};
const owner = metadata => Object.keys(sites).find(id => sites[id].includes(metadata.frontMatter.product));
const listed = blog => blog.blogPosts.filter(post => !post.metadata.unlisted);

function productRoutes(blog, baseUrl, section, addRoute) {
  for (const site of Object.keys(sites)) {
    const ids = new Set(listed(blog).filter(post => owner(post.metadata) === site).map(post => post.id));
    const root = `${baseUrl}${site}/${section}`;
    const allTagsPath = `${root}/tags`;
    const tags = Object.values(blog.blogTags).map(({label, description, permalink, items}) => ({
      label, description, allTagsPath, permalink: `${allTagsPath}/${permalink.split('/').pop()}`,
      count: items.filter(id => ids.has(id)).length,
    })).filter(tag => tag.count);
    addRoute({path: root, exact: true, component: '@theme/BlogListPage'});
    addRoute({path: allTagsPath, exact: true, component: '@theme/BlogTagsListPage', props: {tags}});
    for (const tag of tags) {
      addRoute({path: tag.permalink, exact: true, component: '@theme/BlogTagsPostsPage', props: {tag}});
    }
  }
}

module.exports = function news({siteDir, baseUrl}) {
  let preview;
  return {
    name: 'news',
    async allContentLoaded({allContent, actions}) {
      const {default: blog, release} = allContent['docusaurus-plugin-content-blog'];
      productRoutes(blog, baseUrl, 'blog', actions.addRoute);
      productRoutes(release, baseUrl, 'release', actions.addRoute);
      const posts = listed(blog).map(({metadata}) => ({
        site: owner(metadata), title: metadata.title, permalink: metadata.permalink, date: metadata.date,
        description: metadata.description, readingTime: metadata.readingTime,
        tags: metadata.tags.map(({label, permalink}) => ({label, permalink})),
        shortTitle: metadata.frontMatter.shortTitle ?? metadata.title, cover: metadata.frontMatter.image,
      }));
      const releases = listed(release).map(({metadata}) => ({
        site: owner(metadata), title: metadata.title, permalink: metadata.permalink, date: metadata.date,
        description: metadata.description, product: metadata.frontMatter.product,
        version: metadata.frontMatter.version, tag: metadata.tags[0].permalink,
        github: metadata.frontMatter.github, registry: metadata.frontMatter.registry,
      }));
      const skydive = releases.find(r => r.site === 'skydive');
      preview = join(siteDir, '.cache/skydive-preview', `${skydive?.version}.html`);
      actions.setGlobalData({posts, releases});
    },
    postBuild({outDir}) {
      if (existsSync(preview)) copyFileSync(preview, join(outDir, 'valen-skydive/demo/index.html'));
    },
  };
};

// Reuse Docusaurus's rendered items and keep the historical team subscriptions working.
module.exports.productFeeds = async function productFeeds(params) {
  const {siteConfig: {url, baseUrl}, outDir, blogPosts} = params;
  const items = await params.defaultCreateFeedItems(params);
  const section = blogPosts[0].metadata.permalink.slice(baseUrl.length).split('/')[0];
  const zh = baseUrl === '/zh-Hans/';
  const label = section === 'blog' ? (zh ? '博客' : 'Blog') : (zh ? '发布记录' : 'Releases');
  for (const [site, [name]] of Object.entries(sites)) {
    const entries = items.filter((_, i) => owner(blogPosts[i].metadata) === site);
    if (!entries.length) continue;
    const link = `${url}${baseUrl}${site}/${section}/`;
    const description = section === 'blog'
      ? (zh ? `${name} 的技术文章与团队动态` : `Technical articles and news about ${name}`)
      : (zh ? `${name} 版本更新说明` : `Release notes for ${name}`);
    const feed = new Feed({id: link, link, title: `${name} ${label}`, description, updated: entries[0].date,
      language: zh ? 'zh-Hans' : 'en', copyright: 'Valen Team'});
    entries.forEach(feed.addItem);
    const dir = join(outDir, site, section);
    mkdirSync(dir, {recursive: true});
    writeFileSync(join(dir, 'rss.xml'), feed.rss2());
    writeFileSync(join(dir, 'atom.xml'), feed.atom1());
  }
  return items;
};
