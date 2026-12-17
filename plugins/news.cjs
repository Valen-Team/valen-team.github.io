// Every listed blog post, news item and release, as global data for the sidebars, rails, card grids and release lists.
module.exports = function news() {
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
      actions.setGlobalData({posts: posts(blogs.default), articles: posts(blogs.blogs), releases: listed(blogs.release).map(({metadata}) => ({
        title: metadata.title, permalink: metadata.permalink, date: metadata.date, description: metadata.description,
        product: metadata.frontMatter.product, version: metadata.frontMatter.version, tag: metadata.tags[0].permalink,
        github: metadata.frontMatter.github, registry: metadata.frontMatter.registry,
      }))});
    },
  };
};
