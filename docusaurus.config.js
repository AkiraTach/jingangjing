// @ts-check
import {themes as prismThemes} from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: '金刚经',
  tagline: '三十二分逐章读解',
  favicon: 'img/favicon.ico',
  future: {v4: true},
  url: 'https://akiratach.github.io',
  baseUrl: '/jingangjing/',
  organizationName: 'AkiraTach',
  projectName: 'jingangjing',
  onBrokenLinks: 'throw',
  i18n: {
    defaultLocale: 'zh-Hans',
    locales: ['zh-Hans'],
  },
  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          lastVersion: '1.0',
          versions: {
            current: {label: '最新', path: 'next', banner: 'none'},
            '1.0': {label: 'v1.0', path: ''},
          },
        },
        blog: false,
        theme: {customCss: './src/css/custom.css'},
      }),
    ],
  ],
  themes: [
    [
      '@easyops-cn/docusaurus-search-local',
      {hashed: true, language: ['zh', 'en'], indexBlog: false},
    ],
  ],
  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      navbar: {
        title: '金刚经',
        items: [
          {type: 'docSidebar', sidebarId: 'chapters', position: 'left', label: '三十二分'},
          {to: '/chat', label: '对话版', position: 'left'},
          {type: 'docsVersionDropdown', position: 'right'},
        ],
      },
      footer: {
        style: 'dark',
        copyright: '《金刚般若波罗蜜经》姚秦鸠摩罗什译 · 原文与白话解析',
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
};

export default config;
