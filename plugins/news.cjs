// Every listed blog post, news item and release, as global data for the sidebars, rails, card grids and release lists.
const {copyFileSync, existsSync} = require('node:fs');
const {join} = require('node:path');

module.exports = function news({siteDir}) {
  let preview;
  return {
    name: 'news',
    async allContentLoaded({allContent, actions}) {
      const blogs = allContent['docusaurus-plugin-content-blog'];
      const listed = blog => blog.blogPosts.filter(post => !post.metadata.unlisted);
      const posts = blog => listed(blog).map(({metadata, content}) => ({
        title: metadata.title, permalink: metadata.permalink, date: metadata.date, description: metadata.description,
        readingTime: metadata.readingTime, authors: metadata.authors.map(author => author.name),
        tags: metadata.tags.map(({label, permalink}) => ({label, permalink})),
        // The cover is the frontmatter image, else the first image in the body.
        cover: metadata.frontMatter.image ?? /!\[[^\]]*\]\(([^)\s]+)/.exec(content)?.[1],
      }));
      const skydive = listed(blogs.release).find(post => post.metadata.frontMatter.product === 'Valen Skydive');
      preview = join(siteDir, '.cache/skydive-preview', `${skydive?.metadata.frontMatter.version}.html`);
      actions.setGlobalData({posts: posts(blogs.default), releases: listed(blogs.release).map(({metadata}) => ({
        title: metadata.title, permalink: metadata.permalink, date: metadata.date, description: metadata.description,
        product: metadata.frontMatter.product, version: metadata.frontMatter.version, tag: metadata.tags[0].permalink,
        github: metadata.frontMatter.github, registry: metadata.frontMatter.registry,
      }))});
    },
    postBuild({outDir}) {
      // Keep the static download page when the matching release bundle is unavailable.
      if (existsSync(preview)) {
        copyFileSync(preview, join(outDir, 'valen-skydive/demo/index.html'));
      }
    },
  };
};
