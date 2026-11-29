// Every listed news post, as global data for the News sidebar, tag rail and card grids.
module.exports = function news() {
  return {
    name: 'news',
    async allContentLoaded({allContent, actions}) {
      const {blogPosts} = allContent['docusaurus-plugin-content-blog'].default;
      actions.setGlobalData({posts: blogPosts.filter(post => !post.metadata.unlisted).map(({metadata, content}) => ({
        title: metadata.title, permalink: metadata.permalink, date: metadata.date, description: metadata.description,
        readingTime: metadata.readingTime, authors: metadata.authors.map(author => author.name),
        tags: metadata.tags.map(({label, permalink}) => ({label, permalink})),
        // The cover is the frontmatter image, else the first image in the body.
        cover: metadata.frontMatter.image ?? /!\[[^\]]*\]\(([^)\s]+)/.exec(content)?.[1],
      }))});
    },
  };
};
