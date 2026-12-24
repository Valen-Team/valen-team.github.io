import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import {themes} from 'prism-react-renderer';

// Doc pages and news posts link to their source file; Chinese pages to the translation under i18n/zh-Hans.
const docSource = {editUrl: 'https://github.com/Valen-Team/valen-team.github.io/edit/main/', editLocalizedFiles: true, showLastUpdateTime: true};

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
    docs: {sidebarPath: './sidebars.ts', ...docSource},
    blog: {
      routeBasePath: 'news',
      blogTitle: 'News & releases',
      blogDescription: 'Models, benchmarks, tools, and research from Valen Team.',
      blogSidebarCount: 0,
      postsPerPage: 'ALL',
      showReadingTime: true,
      feedOptions: {type: ['rss', 'atom'], title: 'Valen Team — News'},
      onUntruncatedBlogPosts: 'throw',
      ...docSource,
    },
    theme: {customCss: './src/css/custom.css'},
  } satisfies Preset.Options]],
  plugins: ['./plugins/cookbook-redirects.cjs', './plugins/llms-txt.cjs', './plugins/news.cjs', ['@docusaurus/plugin-content-docs', {
    id: 'cookbook', path: 'cookbook', routeBasePath: 'cookbook',
    sidebarPath: './cookbook-sidebars.ts', ...docSource,
  }], ['@docusaurus/plugin-content-blog', {
    id: 'blogs', path: 'blogs', routeBasePath: 'blogs',
    blogTitle: 'Blogs', blogDescription: 'Research and engineering notes from Valen Team on design decisions, experiments and failures.',
    blogSidebarCount: 0, postsPerPage: 'ALL', archiveBasePath: null, showReadingTime: true,
    onInlineTags: 'throw', onUntruncatedBlogPosts: 'throw',
    feedOptions: {type: ['rss', 'atom'], title: 'Valen Team — Blogs'},
    ...docSource,
  }], ['@docusaurus/plugin-content-blog', {
    // Releases: one Markdown file per release and locale; the product is its tag.
    id: 'release', path: 'release', routeBasePath: 'release',
    blogTitle: 'Releases', blogDescription: 'Every release of Valen, Roller, Open Skydive, the SDKs and integrations, newest first.',
    blogSidebarCount: 0, postsPerPage: 'ALL', archiveBasePath: null, onInlineTags: 'throw', onUntruncatedBlogPosts: 'ignore',
    feedOptions: {type: ['rss', 'atom'], title: 'Valen Team — Releases'},
    ...docSource,
  }], ['@docusaurus/plugin-content-docs', {
    id: 'roller', path: 'roller', routeBasePath: 'roller',
    sidebarPath: './roller-sidebars.ts', ...docSource,
  }], ['@docusaurus/plugin-content-docs', {
    id: 'open-skydive', path: 'open-skydive', routeBasePath: 'open-skydive',
    sidebarPath: './open-skydive-sidebars.ts', ...docSource,
  }]],
  themeConfig: {
    image: 'img/social-card.png',
    colorMode: {defaultMode: 'light', disableSwitch: true, respectPrefersColorScheme: false},
    prism: {theme: themes.github, darkTheme: themes.dracula, additionalLanguages: ['bash', 'python', 'json']},
    metadata: [{name: 'theme-color', content: '#195F9D'}],
  } satisfies Preset.ThemeConfig,
};

export default config;
