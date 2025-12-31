# Implementation Plan: Physical AI & Humanoid Robotics Textbook

**Branch**: `001-physical-ai-textbook` | **Date**: 2025-12-30 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-physical-ai-textbook/spec.md`

**Note**: This template is filled in by the `/sp.plan` command. See `.specify/templates/commands/plan.md` for the execution workflow.

## Summary

Build a comprehensive educational textbook website for Physical AI & Humanoid Robotics using Docusaurus v3 as the static site generator. The site will cover 4 modules over 13 weeks with MDX-powered content, interactive React components, code examples with syntax highlighting, Mermaid diagrams, and full-text search via Algolia DocSearch. Deployment targets GitHub Pages with automated CI/CD.

## Technical Context

**Language/Version**: Node.js 20.x LTS, TypeScript 5.x, React 18.x
**Primary Dependencies**: Docusaurus 3.x (latest stable), @docusaurus/preset-classic, @docusaurus/theme-mermaid, prism-react-renderer, @easyops-cn/docusaurus-search-local (fallback for Algolia)
**Storage**: N/A (static site, file-based content in MDX/Markdown)
**Testing**: Docusaurus build validation, link checking with docusaurus-plugin-broken-links, Lighthouse CI for accessibility
**Target Platform**: Web (static site hosted on GitHub Pages), responsive design (320px-2560px)
**Project Type**: Static documentation site (single project)
**Performance Goals**: Lighthouse score 90+ (Performance, Accessibility), search results <2s, page load <3s on 3G
**Constraints**: Static site generation, no server-side rendering at runtime, SEO-friendly, accessible (WCAG 2.1 AA)
**Scale/Scope**: 4 modules, 13 weekly chapters, ~50+ content pages, 50+ glossary entries, mobile-responsive

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Status | Implementation Alignment |
|-----------|--------|--------------------------|
| **Clear, Progressive Learning Structure** | ✅ PASS | Content organized from intro (Weeks 1-2) → ROS 2 fundamentals (Module 1) → Digital Twin (Module 2) → Isaac (Module 3) → VLA (Module 4). Each week builds on previous; clear learning outcomes per module/week. |
| **Practical, Hands-on Examples** | ✅ PASS | Every weekly chapter includes code examples with syntax highlighting (Prism), copy functionality, and expected outputs. Practical exercises integrated throughout. |
| **Comprehensive Tool Coverage** | ✅ PASS | Full coverage: ROS 2 (Weeks 3-5), Gazebo (Week 6), Unity (Week 7), NVIDIA Isaac (Weeks 8-10). Hardware requirements section documents all tools. |
| **Student-Friendly Explanations** | ✅ PASS | MDX enables rich content with admonitions (tips, warnings), Mermaid diagrams for architecture visualization, tabs for multi-language code examples. |
| **Documentation Standards** | ✅ PASS | Docusaurus enforces consistent Markdown/MDX structure, frontmatter standards, sidebar organization. Build validation catches formatting issues. |
| **Accessibility and Readability** | ✅ PASS | Dark/light theme support, mobile-responsive design (320px-2560px), WCAG 2.1 AA target, semantic HTML from Docusaurus. |

**Gate Result**: ✅ All constitution principles satisfied. Proceeding to Phase 0.

## Project Structure

### Documentation (this feature)

```text
specs/001-physical-ai-textbook/
├── plan.md              # This file (/sp.plan command output)
├── research.md          # Phase 0 output (/sp.plan command)
├── data-model.md        # Phase 1 output (/sp.plan command)
├── quickstart.md        # Phase 1 output (/sp.plan command)
├── contracts/           # Phase 1 output (/sp.plan command)
│   └── docusaurus-config.schema.json  # Configuration contract
└── tasks.md             # Phase 2 output (/sp.tasks command - NOT created by /sp.plan)
```

### Source Code (repository root)

```text
physical-ai-textbook/           # Repository root (Docusaurus project)
├── docusaurus.config.ts        # Main Docusaurus configuration
├── sidebars.ts                 # Sidebar navigation configuration
├── package.json                # Node.js dependencies
├── tsconfig.json               # TypeScript configuration
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Actions CI/CD for GitHub Pages
├── docs/                       # Main textbook content (MDX files)
│   ├── intro/                  # Weeks 1-2: Introduction content
│   │   ├── index.md            # Course overview
│   │   ├── week-1.mdx          # Physical AI landscape
│   │   └── week-2.mdx          # Environment setup
│   ├── module-1-ros2/          # Module 1: ROS 2 (Weeks 3-5)
│   │   ├── index.md            # Module overview
│   │   ├── week-3.mdx          # ROS 2 Architecture
│   │   ├── week-4.mdx          # Python rclpy
│   │   └── week-5.mdx          # URDF
│   ├── module-2-digital-twin/  # Module 2: Gazebo & Unity (Weeks 6-7)
│   │   ├── index.md
│   │   ├── week-6.mdx          # Gazebo
│   │   └── week-7.mdx          # Unity
│   ├── module-3-isaac/         # Module 3: NVIDIA Isaac (Weeks 8-10)
│   │   ├── index.md
│   │   ├── week-8.mdx          # Isaac Sim
│   │   ├── week-9.mdx          # Isaac ROS
│   │   └── week-10.mdx         # Nav2
│   ├── module-4-vla/           # Module 4: VLA (Weeks 11-13)
│   │   ├── index.md
│   │   ├── week-11.mdx         # Whisper voice
│   │   ├── week-12.mdx         # LLM planning
│   │   └── week-13.mdx         # Capstone
│   ├── resources/              # Supporting content
│   │   ├── hardware.mdx        # Hardware requirements
│   │   ├── glossary.mdx        # Technical glossary
│   │   ├── assessment.mdx      # Assessment guidelines
│   │   └── setup.mdx           # Installation instructions
│   └── _category_.json         # Root docs category config
├── src/
│   ├── components/             # Custom React components
│   │   ├── CodeExample/        # Enhanced code block with output display
│   │   ├── Exercise/           # Practical exercise wrapper
│   │   └── LearningObjectives/ # Learning objectives display
│   ├── css/
│   │   └── custom.css          # Custom styles for educational content
│   ├── pages/
│   │   └── index.tsx           # Custom homepage
│   └── theme/                  # Theme customizations (swizzled components)
├── static/
│   ├── img/                    # Images, diagrams, logos
│   └── files/                  # Downloadable assets (code samples, datasets)
└── specs/                      # Feature specifications (preserved)
```

**Structure Decision**: Standard Docusaurus v3 documentation site structure. Content in `docs/` follows the 4-module, 13-week course structure. Custom React components in `src/components/` for enhanced educational features (exercises, code examples with expected output). GitHub Actions workflow for automated deployment to GitHub Pages.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

No violations detected. All constitution principles satisfied by the Docusaurus v3 static site approach.
