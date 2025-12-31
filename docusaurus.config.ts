import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'Physical AI & Humanoid Robotics',
  tagline: 'A comprehensive 13-week course on building intelligent humanoid robots',
  favicon: 'img/favicon.ico',

  url: 'https://github.io',
  baseUrl: '/physical-ai-textbook/',

  organizationName: 'physical-ai',
  projectName: 'physical-ai-textbook',

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  markdown: {
    mermaid: false,
  },

  themes: [
    [
      require.resolve("@easyops-cn/docusaurus-search-local"),
      {
        hashed: true,
        language: ["en"],
        highlightSearchTermsOnTargetPage: true,
        explicitSearchResultPath: true,
        indexBlog: false,
      },
    ],
  ],

  presets: [
    [
      '@docusaurus/preset-classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          routeBasePath: '/',
          showLastUpdateTime: true,
          showLastUpdateAuthor: true,
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    navbar: {
      title: 'Physical AI Textbook',
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'textbookSidebar',
          position: 'left',
          label: 'Course Content',
        },
        {
          to: '/resources/hardware',
          label: 'Hardware',
          position: 'left',
        },
        {
          to: '/resources/glossary',
          label: 'Glossary',
          position: 'left',
        },
        {
          href: 'https://github.com/physical-ai/physical-ai-textbook',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Course',
          items: [
            { label: 'Getting Started', to: '/' },
            { label: 'Module 1: ROS 2', to: '/module-1-ros2' },
            { label: 'Module 2: Digital Twin', to: '/module-2-digital-twin' },
            { label: 'Module 3: Isaac', to: '/module-3-isaac' },
            { label: 'Module 4: VLA', to: '/module-4-vla' },
          ],
        },
        {
          title: 'Resources',
          items: [
            { label: 'Hardware Requirements', to: '/resources/hardware' },
            { label: 'Glossary', to: '/resources/glossary' },
            { label: 'Assessment', to: '/resources/assessment' },
            { label: 'Setup Guide', to: '/resources/setup' },
          ],
        },
        {
          title: 'More',
          items: [
            { label: 'GitHub', href: 'https://github.com/physical-ai/physical-ai-textbook' },
          ],
        },
      ],
      copyright: `Copyright ${new Date().getFullYear()} Physical AI Textbook. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['python', 'yaml', 'cpp', 'markup', 'bash', 'json'],
    },
    colorMode: {
      defaultMode: 'light',
      disableSwitch: false,
      respectPrefersColorScheme: true,
    },
    tableOfContents: {
      minHeadingLevel: 2,
      maxHeadingLevel: 4,
    },
    docs: {
      sidebar: {
        hideable: true,
        autoCollapseCategories: true,
      },
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
