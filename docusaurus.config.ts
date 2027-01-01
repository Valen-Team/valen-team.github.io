import {productFeeds} from './plugins/news.cjs';
import {products} from './docs-sources.json';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import {themes} from 'prism-react-renderer';

const config: Config = {
  title: 'Valen Team',
  customFields: {decisionProxyUrl: process.env.VALEN_DEMO_PROXY_URL || 'https://api.valen-team.workers.dev/v1/decisions'},
  tagline: 'Fast Decisions. Continuous Evolution.',
  favicon: 'img/valen-mark.png',
  url: 'https://valen-team.github.io',
  baseUrl: '/',
  organizationName: 'Valen-Team',
  projectName: 'valen-team.github.io',
  trailingSlash: true,
  onBrokenLinks: 'throw',
  markdown: {format: 'detect', hooks: {onBrokenMarkdownLinks: 'throw'}},
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'zh-Hans'],
    localeConfigs: {en: {label: 'English', htmlLang: 'en'}, 'zh-Hans': {label: '简体中文', htmlLang: 'zh-CN'}},
  },
  presets: [['classic', {
    docs: {sidebarPath: './sidebars.ts', showLastUpdateTime: true},
    blog: {
      routeBasePath: 'blog',
      blogTitle: 'Blog',
      blogDescription: 'Releases, research notes, benchmarks, and engineering deep dives from Valen Team.',
      blogSidebarCount: 0,
      postsPerPage: 'ALL',
      showReadingTime: true,
      onInlineTags: 'throw',
      feedOptions: {type: ['rss', 'atom'], limit: false, createFeedItems: productFeeds, title: 'Valen Team — Blog'},
      onUntruncatedBlogPosts: 'throw',
      showLastUpdateTime: true,
    },
    theme: {customCss: './src/css/custom.css'},
  } satisfies Preset.Options]],
  plugins: ['./plugins/llms-txt.cjs', './plugins/cookbook-redirects.cjs', './plugins/news.cjs', ['@docusaurus/plugin-content-blog', {
    // Releases: one Markdown file per release and locale; the product is its tag.
    id: 'release', path: 'release', routeBasePath: 'release',
    blogTitle: 'Releases', blogDescription: 'Every release of Valen, Roller, Valen Skydive, the SDKs and integrations, newest first.',
    blogSidebarCount: 0, postsPerPage: 'ALL', archiveBasePath: null, onInlineTags: 'throw', onUntruncatedBlogPosts: 'ignore',
    feedOptions: {type: ['rss', 'atom'], limit: false, createFeedItems: productFeeds, title: 'Valen Team — Releases'},
    showLastUpdateTime: true,
  }], ['@docusaurus/plugin-content-docs', {
    id: 'cookbook', path: '.product-docs/cookbook', routeBasePath: 'valen/cookbook', sidebarPath: './cookbook-sidebars.ts',
  }], ...products.filter(p => p.enabled).map(({id, enTarget}) => [
    '@docusaurus/plugin-content-docs', {
      id, path: enTarget, routeBasePath: `${id}/docs`, sidebarPath: `./${id}-sidebars.ts`,
    },
  ] as [string, object])],
  themeConfig: {
    image: 'img/social-card.png',
    colorMode: {defaultMode: 'light', disableSwitch: false, respectPrefersColorScheme: false},
    prism: {theme: themes.github, darkTheme: themes.dracula, additionalLanguages: ['bash', 'python', 'json']},
    metadata: [{name: 'theme-color', content: '#195F9D'}],
  } satisfies Preset.ThemeConfig,
};

export default config;
