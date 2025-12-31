# Research: Physical AI & Humanoid Robotics Textbook

**Branch**: `001-physical-ai-textbook` | **Date**: 2025-12-30

## Phase 0: Research Findings

### 1. Docusaurus v3 Setup & Configuration

**Decision**: Use Docusaurus 3.x with `@docusaurus/preset-classic` and TypeScript configuration

**Rationale**:
- Docusaurus 3.x is the latest stable version with full MDX 3 support
- `@docusaurus/preset-classic` bundles docs plugin, blog plugin, theme, and common features
- TypeScript configuration (`docusaurus.config.ts`) provides type safety and better IDE support
- Default structure aligns with educational content organization needs

**Alternatives Considered**:
- **Docusaurus 2.x**: Older, lacks MDX 3 features, security updates ending
- **VitePress**: Vue-based, less React ecosystem integration for custom components
- **GitBook**: SaaS-based, less control over customization and deployment
- **MkDocs**: Python-based, different ecosystem, less interactive component support

**Implementation**:
```bash
npm init docusaurus@latest physical-ai-textbook classic --typescript
```

### 2. Project Structure for Educational Content

**Decision**: Organize `docs/` folder by module with weekly content files using MDX

**Rationale**:
- Module-based folders (`module-1-ros2/`, `module-2-digital-twin/`, etc.) create clear boundaries
- Each week as a separate `.mdx` file enables granular navigation and progress tracking
- Module `index.md` files serve as landing pages with learning outcomes and prerequisites
- MDX format enables embedding React components (exercises, interactive elements)

**Alternatives Considered**:
- **Flat structure**: All weeks in single folder - harder to navigate at scale
- **Numbered folders** (`01-ros2/`): Less readable, sorting issues with 10+ items
- **Markdown only**: No interactive components, limited educational features

**File Naming Convention**:
```
docs/
├── intro/
│   ├── index.md          # Course overview landing page
│   ├── week-1.mdx        # Physical AI landscape
│   └── week-2.mdx        # Environment setup
├── module-1-ros2/
│   ├── index.md          # Module 1 overview, learning outcomes
│   ├── week-3.mdx        # ROS 2 Architecture
│   ├── week-4.mdx        # Python rclpy
│   └── week-5.mdx        # URDF
```

### 3. Sidebar Navigation Configuration

**Decision**: Use manually configured `sidebars.ts` with typed sidebar items

**Rationale**:
- Manual configuration provides precise control over ordering and grouping
- TypeScript types (`SidebarsConfig`) prevent configuration errors
- Category labels can be customized for educational context
- Supports collapsible categories for cleaner navigation

**Alternatives Considered**:
- **Auto-generated sidebars**: Less control, depends on file naming
- **Per-folder `_category_.json`**: Scattered configuration, harder to maintain

**Configuration Pattern**:
```typescript
import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  textbookSidebar: [
    {
      type: 'category',
      label: 'Introduction',
      items: ['intro/index', 'intro/week-1', 'intro/week-2'],
    },
    {
      type: 'category',
      label: 'Module 1: ROS 2',
      items: ['module-1-ros2/index', 'module-1-ros2/week-3', ...],
    },
    // ... modules 2-4
  ],
};
```

### 4. Search Functionality

**Decision**: Use local search plugin initially, migrate to Algolia DocSearch when traffic justifies

**Rationale**:
- `@easyops-cn/docusaurus-search-local` provides offline-capable search without external dependencies
- Algolia DocSearch requires application and approval (free for open source)
- Local search works immediately on deployment without configuration delays
- Easy migration path to Algolia later

**Alternatives Considered**:
- **Algolia DocSearch only**: Requires approval process, external dependency
- **Typesense**: Self-hosted option, adds infrastructure complexity
- **No search**: Unacceptable for 50+ page educational site

**Local Search Configuration**:
```typescript
themes: [
  [
    require.resolve("@easyops-cn/docusaurus-search-local"),
    {
      hashed: true,
      language: ["en"],
      highlightSearchTermsOnTargetPage: true,
      explicitSearchResultPath: true,
    },
  ],
],
```

### 5. Code Syntax Highlighting & Features

**Decision**: Use built-in Prism with additional language support and line highlighting

**Rationale**:
- Docusaurus includes Prism by default via `@docusaurus/theme-classic`
- Supports Python, YAML, C++, XML, Bash for robotics content
- Line highlighting and line numbers enhance code explanations
- Built-in copy button satisfies FR-012

**Alternatives Considered**:
- **Shiki**: Better highlighting but more complex setup
- **highlight.js**: Less features than Prism in Docusaurus context

**Configuration**:
```typescript
themeConfig: {
  prism: {
    theme: prismThemes.github,
    darkTheme: prismThemes.dracula,
    additionalLanguages: ['python', 'yaml', 'cpp', 'xml', 'bash', 'json'],
  },
},
```

### 6. Mermaid Diagrams

**Decision**: Enable `@docusaurus/theme-mermaid` for architecture and flow visualizations

**Rationale**:
- Native Docusaurus integration, no external services
- Markdown-based diagrams are version control friendly
- Supports flowcharts, sequence diagrams, class diagrams needed for robotics architecture
- Dark/light mode compatible

**Alternatives Considered**:
- **Static images**: Not version-control friendly, harder to update
- **draw.io embeds**: External tool dependency
- **PlantUML**: Requires server-side rendering

**Configuration**:
```typescript
markdown: {
  mermaid: true,
},
themes: ['@docusaurus/theme-mermaid'],
```

### 7. Admonitions & Tabs

**Decision**: Use built-in admonitions and `@docusaurus/theme-classic` tabs

**Rationale**:
- Admonitions (note, tip, info, warning, danger) enhance educational content
- Tabs enable showing Python vs C++ or different OS instructions side-by-side
- Both are built into `@docusaurus/preset-classic`
- MDX syntax is clean and maintainable

**Usage Patterns**:
```mdx
:::tip Learning Tip
Understanding nodes before topics makes ROS 2 easier to grasp.
:::

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs>
  <TabItem value="python" label="Python">
    ```python
    # Python code
    ```
  </TabItem>
  <TabItem value="cpp" label="C++">
    ```cpp
    // C++ code
    ```
  </TabItem>
</Tabs>
```

### 8. GitHub Pages Deployment

**Decision**: Use GitHub Actions with `actions/deploy-pages@v4` for deployment

**Rationale**:
- Native GitHub integration, no additional services
- Modern deployment method (upload artifact + deploy pages)
- Supports custom domains
- Free for public repositories

**Alternatives Considered**:
- **peaceiris/actions-gh-pages**: Older pattern, pushes to gh-pages branch
- **Netlify**: Additional service to manage
- **Vercel**: Additional service, overkill for static docs

**Workflow Configuration**:
```yaml
name: Deploy to GitHub Pages
on:
  push:
    branches: [main]
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
      - run: npm ci
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: build
  deploy:
    needs: build
    permissions:
      pages: write
      id-token: write
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    steps:
      - uses: actions/deploy-pages@v4
        id: deployment
```

### 9. Custom Styling

**Decision**: Extend default theme via `src/css/custom.css` with CSS custom properties

**Rationale**:
- Preserves Docusaurus theme updates compatibility
- CSS custom properties enable dark/light mode support
- Minimal CSS additions for educational-specific styling
- No need for complex CSS-in-JS for static content site

**Focus Areas**:
- Code block sizing for readability
- Exercise and tip styling
- Table styling for hardware requirements
- Print-friendly styles for offline reading

### 10. Custom React Components

**Decision**: Create minimal custom components for educational features

**Rationale**:
- `<LearningObjectives>` - standardized display of weekly objectives
- `<Exercise>` - structured exercise wrapper with objectives, steps, expected output
- `<CodeExample>` - enhanced code block with terminal output display
- Keeps content consistent across 13 weeks
- Components in `src/components/` follow Docusaurus conventions

**Component Strategy**:
- Start with basic components, enhance based on content needs
- Use TypeScript for prop validation
- Keep styling consistent with Docusaurus theme variables

## Summary of Technology Stack

| Aspect | Decision | Package/Tool |
|--------|----------|--------------|
| Framework | Docusaurus 3.x | `@docusaurus/core` |
| Language | TypeScript | `typescript` |
| Content Format | MDX | Built-in |
| Styling | CSS custom properties | `src/css/custom.css` |
| Diagrams | Mermaid | `@docusaurus/theme-mermaid` |
| Search | Local (initial) | `@easyops-cn/docusaurus-search-local` |
| Deployment | GitHub Pages | GitHub Actions |
| CI/CD | GitHub Actions | `.github/workflows/deploy.yml` |

## Remaining Decisions

All technical decisions have been resolved. No NEEDS CLARIFICATION items remain.
