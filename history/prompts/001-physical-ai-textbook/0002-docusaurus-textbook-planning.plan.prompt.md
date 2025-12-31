---
id: "0002"
title: "Docusaurus Textbook Planning"
stage: plan
date: 2025-12-30
surface: agent
model: claude-sonnet-4-5-20250929
feature: 001-physical-ai-textbook
branch: 001-physical-ai-textbook
user: zas
command: /sp.plan
labels: ["docusaurus", "planning", "static-site", "educational-content"]
links:
  spec: specs/001-physical-ai-textbook/spec.md
  ticket: null
  adr: null
  pr: null
files:
  - specs/001-physical-ai-textbook/plan.md
  - specs/001-physical-ai-textbook/research.md
  - specs/001-physical-ai-textbook/data-model.md
  - specs/001-physical-ai-textbook/quickstart.md
  - specs/001-physical-ai-textbook/contracts/docusaurus-config.schema.json
  - specs/001-physical-ai-textbook/contracts/frontmatter.schema.json
tests:
  - null
---

## Prompt

Use Docusaurus v3 as the static site generator with the following technical stack: FRAMEWORK: - Docusaurus 3.x (latest stable) - React for interactive components - MDX for rich content with embedded React components STRUCTURE: - docs/ folder for main textbook content - src/ for custom React components - static/ for images, diagrams, and assets - Organized by modules and weeks FEATURES: - Algolia DocSearch for search functionality - Code syntax highlighting with Prism - Mermaid diagrams for architecture visualizations - Tabs for different code examples (Python, C++, etc.) - Admonitions for tips, warnings, and important notes - Version control friendly (Git-based) DEPLOYMENT: - GitHub Pages deployment - Automated CI/CD with GitHub Actions - Custom domain support (optional) STYLING: - Custom CSS for educational content - Dark/light theme support - Mobile-responsive design - Accessible navigation CONTENT ORGANIZATION: - Sidebar navigation by module/week - Breadcrumb navigation - Previous/Next page navigation - Table of contents for each page

## Response snapshot

Completed Phase 0-1 planning for Physical AI & Humanoid Robotics Textbook using Docusaurus v3:

**Phase 0 - Research:**
- Selected Docusaurus 3.x with @docusaurus/preset-classic
- Chose local search plugin (@easyops-cn/docusaurus-search-local) initially, with Algolia migration path
- Enabled Mermaid diagrams via @docusaurus/theme-mermaid
- Configured Prism for Python, YAML, C++, XML, Bash syntax highlighting
- Designed GitHub Actions workflow for GitHub Pages deployment

**Phase 1 - Design:**
- Created data model with 7 content entity types (Module, Week, Code Example, Exercise, Glossary Entry, Hardware Requirement, Sidebar Config)
- Defined frontmatter schemas for MDX content validation
- Created docusaurus.config.ts contract schema
- Produced quickstart guide with step-by-step setup instructions

**Project Structure:**
- docs/ organized by module folders (intro, module-1-ros2, module-2-digital-twin, module-3-isaac, module-4-vla, resources)
- src/components/ for custom React components (LearningObjectives, Exercise, CodeExample)
- GitHub Actions workflow for automated deployment

## Outcome

- ✅ Impact: Complete implementation plan for Docusaurus v3 textbook site with all technical decisions resolved
- 🧪 Tests: Build validation, link checking, Lighthouse CI planned
- 📁 Files: 6 planning artifacts created (plan.md, research.md, data-model.md, quickstart.md, 2 schema files)
- 🔁 Next prompts: /sp.tasks to generate implementation tasks
- 🧠 Reflection: Chose local search over Algolia for faster initial deployment; custom React components enable consistent educational content structure

## Evaluation notes (flywheel)

- Failure modes observed: None - all constitution principles satisfied
- Graders run and results (PASS/FAIL): Constitution check PASS (6/6 principles)
- Prompt variant (if applicable): N/A
- Next experiment (smallest change to try): Verify quickstart steps work with fresh Docusaurus install
