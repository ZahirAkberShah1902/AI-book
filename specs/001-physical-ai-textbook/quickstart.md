# Quickstart: Physical AI & Humanoid Robotics Textbook

**Branch**: `001-physical-ai-textbook` | **Date**: 2025-12-30

## Prerequisites

Before starting, ensure you have:

- **Node.js**: v20.x LTS or later ([Download](https://nodejs.org/))
- **npm**: v10.x or later (comes with Node.js)
- **Git**: Latest version
- **Code Editor**: VS Code recommended with MDX extension

Verify installation:
```bash
node --version  # Should be v20.x or later
npm --version   # Should be v10.x or later
git --version
```

---

## Quick Setup (5 minutes)

### Step 1: Initialize Docusaurus Project

```bash
# From repository root
npx create-docusaurus@latest . classic --typescript

# If prompted about existing files, choose to keep existing (specs/, .specify/)
```

### Step 2: Install Additional Dependencies

```bash
# Mermaid diagrams
npm install @docusaurus/theme-mermaid

# Local search (use until Algolia is configured)
npm install @easyops-cn/docusaurus-search-local
```

### Step 3: Configure Docusaurus

Replace `docusaurus.config.ts` with:

```typescript
import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'Physical AI & Humanoid Robotics',
  tagline: 'A comprehensive 13-week course on building intelligent humanoid robots',
  favicon: 'img/favicon.ico',

  url: 'https://YOUR_GITHUB_USERNAME.github.io',
  baseUrl: '/physical-ai-textbook/',

  organizationName: 'YOUR_GITHUB_USERNAME',
  projectName: 'physical-ai-textbook',

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  markdown: {
    mermaid: true,
  },

  themes: ['@docusaurus/theme-mermaid'],

  presets: [
    [
      '@docusaurus/preset-classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          routeBasePath: '/',
          editUrl: 'https://github.com/YOUR_GITHUB_USERNAME/physical-ai-textbook/tree/main/',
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
          href: 'https://github.com/YOUR_GITHUB_USERNAME/physical-ai-textbook',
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
            { label: 'Hardware Requirements', to: '/resources/hardware' },
          ],
        },
        {
          title: 'Resources',
          items: [
            { label: 'Glossary', to: '/resources/glossary' },
            { label: 'Assessment', to: '/resources/assessment' },
          ],
        },
        {
          title: 'More',
          items: [
            { label: 'GitHub', href: 'https://github.com/YOUR_GITHUB_USERNAME/physical-ai-textbook' },
          ],
        },
      ],
      copyright: `Copyright ${new Date().getFullYear()} Physical AI Textbook. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['python', 'yaml', 'cpp', 'xml', 'bash', 'json'],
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
```

### Step 4: Configure Sidebar Navigation

Replace `sidebars.ts` with:

```typescript
import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  textbookSidebar: [
    {
      type: 'category',
      label: 'Getting Started',
      collapsed: false,
      items: [
        'intro/index',
        'intro/week-1',
        'intro/week-2',
      ],
    },
    {
      type: 'category',
      label: 'Module 1: ROS 2',
      link: { type: 'doc', id: 'module-1-ros2/index' },
      items: [
        'module-1-ros2/week-3',
        'module-1-ros2/week-4',
        'module-1-ros2/week-5',
      ],
    },
    {
      type: 'category',
      label: 'Module 2: Digital Twin',
      link: { type: 'doc', id: 'module-2-digital-twin/index' },
      items: [
        'module-2-digital-twin/week-6',
        'module-2-digital-twin/week-7',
      ],
    },
    {
      type: 'category',
      label: 'Module 3: NVIDIA Isaac',
      link: { type: 'doc', id: 'module-3-isaac/index' },
      items: [
        'module-3-isaac/week-8',
        'module-3-isaac/week-9',
        'module-3-isaac/week-10',
      ],
    },
    {
      type: 'category',
      label: 'Module 4: VLA',
      link: { type: 'doc', id: 'module-4-vla/index' },
      items: [
        'module-4-vla/week-11',
        'module-4-vla/week-12',
        'module-4-vla/week-13',
      ],
    },
    {
      type: 'category',
      label: 'Resources',
      items: [
        'resources/hardware',
        'resources/glossary',
        'resources/assessment',
        'resources/setup',
      ],
    },
  ],
};

export default sidebars;
```

### Step 5: Create Directory Structure

```bash
# Create content directories
mkdir -p docs/intro
mkdir -p docs/module-1-ros2
mkdir -p docs/module-2-digital-twin
mkdir -p docs/module-3-isaac
mkdir -p docs/module-4-vla
mkdir -p docs/resources

# Create custom component directories
mkdir -p src/components/LearningObjectives
mkdir -p src/components/Exercise
mkdir -p src/components/CodeExample
```

### Step 6: Create Placeholder Content

Create `docs/intro/index.md`:
```markdown
---
id: intro
title: Course Overview
sidebar_label: Overview
sidebar_position: 1
description: Introduction to the Physical AI & Humanoid Robotics course covering 4 modules over 13 weeks.
slug: /
---

# Physical AI & Humanoid Robotics

Welcome to the comprehensive 13-week course on building intelligent humanoid robots.

## Course Structure

This course is organized into 4 modules:

1. **Module 1: ROS 2** (Weeks 3-5) - The robotic nervous system
2. **Module 2: Digital Twin** (Weeks 6-7) - Gazebo and Unity simulation
3. **Module 3: NVIDIA Isaac** (Weeks 8-10) - AI-powered robotics
4. **Module 4: VLA** (Weeks 11-13) - Vision-Language-Action integration

## Getting Started

Start with [Week 1](/intro/week-1) to understand the Physical AI landscape.
```

### Step 7: Start Development Server

```bash
npm start
```

Open http://localhost:3000 to view the site.

---

## Development Workflow

### Adding New Content

1. Create MDX file in appropriate `docs/` subfolder
2. Add frontmatter following schemas in `specs/001-physical-ai-textbook/contracts/`
3. Update `sidebars.ts` to include new page
4. Run `npm start` to preview

### Building for Production

```bash
npm run build
```

Output is in `build/` directory.

### Deploying to GitHub Pages

The GitHub Actions workflow (`.github/workflows/deploy.yml`) automatically deploys on push to `main`.

Manual deployment:
```bash
npm run deploy
```

---

## Project Commands

| Command | Description |
|---------|-------------|
| `npm start` | Start development server |
| `npm run build` | Production build |
| `npm run serve` | Preview production build locally |
| `npm run deploy` | Deploy to GitHub Pages |
| `npm run clear` | Clear build cache |

---

## Next Steps

1. Configure GitHub repository settings for Pages deployment
2. Create placeholder files for all 13 weeks
3. Implement custom React components (`LearningObjectives`, `Exercise`)
4. Add course content following the data model schemas
5. Apply for Algolia DocSearch (optional, for enhanced search)
