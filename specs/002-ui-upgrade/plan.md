# Implementation Plan: Docusaurus UI Upgrade

**Branch**: `002-ui-upgrade` | **Date**: 2025-12-31 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/002-ui-upgrade/spec.md`

**Note**: This template is filled in by the `/sp.plan` command. See `.specify/templates/commands/plan.md` for the execution workflow.

## Summary

Upgrade the Docusaurus documentation site UI to provide a modern, clean, and professional reading experience. The implementation focuses on typography optimization, navigation enhancement, responsive design, light/dark mode support, and accessibility compliance while strictly adhering to Docusaurus theming system best practices.

## Technical Context

**Language/Version**: TypeScript 5.x (Docusaurus standard)
**Primary Dependencies**: Docusaurus 3.x, React 18.x, @docusaurus/preset-classic, CSS custom properties (CSS variables)
**Storage**: N/A - static site, preferences stored in browser localStorage
**Testing**: Visual regression testing (Chromatic/Playwright), axe-core for accessibility
**Target Platform**: Web (desktop + mobile browsers)
**Project Type**: web (Docusaurus documentation site)
**Performance Goals**: <300ms theme transition, <100ms hover feedback, Lighthouse Accessibility score 100
**Constraints**: No external UI frameworks, Docusaurus theming system only, maintain backward compatibility
**Scale/Scope**: Single documentation site, ~50-100 pages, 2-3 theme files

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Status | Evidence |
|-----------|--------|----------|
| Clear, Progressive Learning Structure | N/A | UI upgrade does not affect content structure |
| Practical, Hands-on Examples | N/A | UI upgrade does not affect example content |
| Comprehensive Tool Coverage | N/A | UI upgrade does not affect tool documentation |
| Student-Friendly Explanations | N/A | UI upgrade does not affect explanations |
| Documentation Standards | PASS | Theme customization uses consistent CSS custom properties, maintains Docusaurus conventions |
| Accessibility and Readability | PASS | WCAG 2.1 AA compliance required (SC-006), focus on readability (SC-001), keyboard navigation (SC-007) |

**Result**: PASS - The UI upgrade aligns with the Constitution's "Accessibility and Readability" and "Documentation Standards" principles.

## Project Structure

### Documentation (this feature)

```text
specs/002-ui-upgrade/
├── plan.md              # This file (/sp.plan command output)
├── research.md          # Phase 0 output (/sp.plan command)
├── data-model.md        # Phase 1 output (/sp.plan command)
├── quickstart.md        # Phase 1 output (/sp.plan command)
├── contracts/           # Phase 1 output (/sp.plan command)
└── tasks.md             # Phase 2 output (/sp.tasks command - NOT created by /sp.plan)
```

### Source Code (repository root)

```text
src/
├── css/
│   └── custom.css       # Main theme customization file (Docusaurus standard)
├── theme/
│   ├── index.tsx        # Theme entry point
│   ├── Layout.tsx       # Custom layout wrapper
│   ├── Navbar.tsx       # Custom navbar component
│   └── Sidebar.tsx      # Custom sidebar component
└── components/
    ├── TOC.tsx          # Table of contents customization
    ├── Breadcrumbs.tsx  # Breadcrumb customization
    └── CodeBlock.tsx    # Code block enhancements

static/                   # Static assets (images, fonts)
```

**Structure Decision**: Docusaurus classic theme customization following the official Swizzling pattern. All customizations override base Docusaurus components while keeping changes minimal and focused.

## Phase 0: Research

**Status**: Complete - No unresolved NEEDS CLARIFICATION markers

### Design System Research

**Decision**: Use Docusaurus CSS custom properties (CSS Variables) for theming

**Rationale**:
- Docusaurus 3.x natively supports CSS variables for theming
- No external frameworks needed (satisfies FR-016)
- Automatic dark mode support via Docusaurus color mode system
- Performance: CSS variables update instantly without JS re-render

**Alternatives Considered**:
- Styled-components/Emotion: Rejected - adds external dependency, breaks Docusaurus conventions
- Tailwind CSS: Rejected - heavy framework, requires significant overrides
- SCSS modules: Rejected - Docusaurus uses CSS Modules, SCSS not needed for this scope

### Typography Research

**Decision**: System font stack with custom line-height and spacing

**Rationale**:
- System fonts load instantly (no FOUT), optimal for reading
- Docusaurus already includes font optimization
- Custom CSS variables override defaults for readability

**CSS Variables to Override**:
```css
:root {
  --ifm-font-size-base: 18px;
  --ifm-line-height-base: 1.7;
  --ifm-leading: 1.7;
  --ifm-spacing-horizontal: 2rem;
  --ifm-code-font-size: 90%;
}
```

### Accessibility Research

**Decision**: WCAG 2.1 AA compliance with automated testing

**Rationale**:
- SC-006 requires contrast compliance
- Docusaurus has good base accessibility, needs overrides for contrast
- axe-core integrates with Playwright for automated testing

**Contrast Requirements**:
- Normal text: 4.5:1 minimum
- Large text (18px+ bold, 14px+ regular): 3:1 minimum
- UI components: 3:1 minimum

### Navigation Enhancement Research

**Decision**: Customize via CSS + minimal React component swizzles

**Rationale**:
- Docusaurus sidebar and TOC already support hideable/collapsible modes
- Active state highlighting via CSS is straightforward
- Breadcrumbs are native Docusaurus feature

**Implementation Approach**:
- CSS overrides for active states and hover effects
- Swizzle Sidebar for enhanced scrolling behavior
- Swizzle TOC for smooth scroll spy

## Phase 1: Design & Contracts

### Data Model (Theme Configuration)

**Theme Configuration Entity**

| Field | Type | Description |
|-------|------|-------------|
| `id` | string | Unique theme identifier (e.g., "physical-ai-theme") |
| `light` | ThemePalette | Light mode color palette |
| `dark` | ThemePalette | Dark mode color palette |
| `typography` | TypographySettings | Font sizes, line heights, spacing |
| `navigation` | NavigationSettings | Sidebar, TOC, breadcrumb preferences |

**Theme Palette Entity**

| Field | Type | Default | Description |
|-------|------|---------|-------------|
| `primary` | color | #1a73e8 | Primary brand color |
| `secondary` | color | #5f6368 | Secondary text color |
| `background` | color | #ffffff | Page background |
| `surface` | color | #f8f9fa | Card/surface background |
| `text` | color | #202124 | Primary text |
| `codeBackground` | color | #f1f3f4 | Code block background |

**User Preferences Entity**

| Field | Type | Default | Description |
|-------|------|---------|-------------|
| `theme` | 'light' \| 'dark' \| 'system' | 'system' | Theme preference |
| `sidebarcollapsed` | boolean | false | Sidebar collapsed state |
| `lastUpdated` | timestamp | - | Last preference update |

### Contracts

Since this is a frontend-only UI customization, there are no API contracts to define. All interactions are handled by Docusaurus's built-in systems:

- **Theme toggle**: Docusaurus native `useColorMode` hook
- **Sidebar state**: Docusaurus native `useSidebarVisibility` hook
- **TOC state**: Docusaurus native `useTOC` hook
- **User preferences**: Browser `localStorage` API

### Quickstart

**Prerequisites**:
```bash
node --version  # Must be >= 18.0
npm --version   # Must be >= 9.0
```

**Installation**:
```bash
npm install
```

**Development**:
```bash
npm start  # Starts dev server at http://localhost:3000
```

**Theme Customization Workflow**:
1. Edit `src/css/custom.css` for CSS variable overrides
2. Run `npm start` to preview changes
3. Test in both light and dark modes
4. Run accessibility audit: `npm run build && npm run serve`

**Testing**:
```bash
# Visual regression (requires Chromatic setup)
npm run test:visual

# Accessibility audit
npm run test:a11y

# Full test suite
npm run test
```

**Deployment**:
```bash
npm run build  # Outputs to build/ directory
npm run serve  # Preview production build
```

### Agent Context Update

**Running agent context update...**

The feature adds no new technologies beyond the Docusaurus stack already in use.
