# Research: Docusaurus UI Upgrade

**Date**: 2025-12-31
**Feature**: 002-ui-upgrade
**Status**: Complete

## Design System Approach

### Decision: Docusaurus CSS Custom Properties (CSS Variables)

**Chosen Approach**: Use native Docusaurus CSS variables for all theming customization

**Rationale**:
- Docusaurus 3.x has comprehensive CSS variable system (`--ifm-*` prefixes)
- Zero external dependencies required (satisfies FR-016)
- Automatic dark mode support through Docusaurus color mode system
- CSS variables update instantly without JavaScript re-render (meets SC-004: <300ms)
- Docusaurus team maintains and documents this approach

**Implementation Pattern**:
```css
:root {
  /* Light mode overrides */
  --ifm-color-primary: #1a73e8;
  --ifm-font-size-base: 18px;
  --ifm-line-height-base: 1.7;
}

[data-theme='dark'] {
  /* Dark mode overrides */
  --ifm-color-primary: #8ab4f8;
  --ifm-background-primary: #1a1a1a;
}
```

**Alternatives Rejected**:
- **Styled-components/Emotion**: Adds runtime styling library, breaks Docusaurus SSR
- **Tailwind CSS**: Heavy framework requiring extensive overrides, contradicts "no heavy UI frameworks"
- **SCSS**: Docusaurus uses CSS Modules, preprocessor not needed for this scope

## Typography System

### Decision: System Font Stack with Custom Line Heights

**Chosen Approach**: System fonts with optimized CSS variables for readability

**Rationale**:
- System fonts (San Francisco, Segoe UI, Roboto) load instantly - no FOUT/FOIT
- 18px base font size with 1.7 line height optimal for long-form reading (meets FR-001)
- Industry standard: GitHub, Vercel, Apple documentation use similar approach

**CSS Variables Configuration**:
```css
:root {
  --ifm-font-family-base: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  --ifm-font-size-base: 18px;
  --ifm-line-height-base: 1.7;
  --ifm-leading: 1.7;
  --ifm-spacing-horizontal: 2rem;
  --ifm-code-font-size: 90%;
  --ifm-code-padding-horizontal: 0.4em;
  --ifm-code-padding-vertical: 0.2em;
}
```

## Accessibility Compliance

### Decision: WCAG 2.1 AA with Automated Testing

**Chosen Approach**: Manual contrast audit + axe-core automated testing

**Rationale**:
- SC-006 explicitly requires WCAG 2.1 AA compliance
- Docusaurus has good base accessibility, needs contrast overrides
- axe-core integrates with Playwright for CI/CD testing

**Contrast Requirements** (per WCAG 2.1 AA):
| Text Type | Minimum Ratio | Target |
|-----------|---------------|--------|
| Normal text | 4.5:1 | 7:1 (AAA goal) |
| Large text (18px+ bold) | 3:1 | 4.5:1 |
| UI components | 3:1 | 4.5:1 |
| Code blocks | 4.5:1 | 7:1 |

**Color Palette for Light Mode**:
```css
:root {
  --ifm-color-primary: #1a73e8;       /* Blue for links/buttons */
  --ifm-color-primary-dark: #1557b0;  /* Hover state */
  --ifm-color-primary-darker: #0d47a1;
  --ifm-color-primary-light: #5e97f6;
  --ifm-color-primary-lighter: #8ab4f8;
  --ifm-color-primary-lightest: #c2e7ff;
  --ifm-text-color: #1f1f1f;          /* High contrast text */
  --ifm-color-emphasis-600: #4a4a4a;  /* Secondary text */
}
```

**Color Palette for Dark Mode**:
```css
[data-theme='dark'] {
  --ifm-color-primary: #8ab4f8;       /* Lighter blue for dark backgrounds */
  --ifm-color-primary-dark: #5c9aff;
  --ifm-color-primary-darker: #4a8af4;
  --ifm-color-primary-light: #b9d3ff;
  --ifm-color-primary-lighter: #d4e7ff;
  --ifm-color-primary-lightest: #f0f7ff;
  --ifm-text-color: #e8eaed;          /* High contrast on dark */
  --ifm-background-color: #1a1a1a;
  --ifm-color-emphasis-600: #9aa0a6;  /* Secondary text */
}
```

## Navigation Enhancement

### Decision: CSS + Minimal React Swizzles

**Chosen Approach**: Override via CSS where possible, swizzle components only when necessary

**Rationale**:
- Docusaurus sidebar, TOC, and breadcrumbs are already well-designed
- CSS overrides sufficient for active states and hover effects
- Swizzling needed only for enhanced scrolling behavior

**CSS Overrides for Navigation**:
```css
/* Sidebar active item styling */
.menu__link--active {
  background-color: var(--ifm-color-primary-lightest);
  color: var(--ifm-color-primary);
  border-left: 3px solid var(--ifm-color-primary);
}

/* TOC active heading */
.table-of-contents__link--active {
  color: var(--ifm-color-primary);
  border-left: 2px solid var(--ifm-color-primary);
  padding-left: 0.5rem;
}

/* Breadcrumb current page */
.breadcrumb-item--active {
  color: var(--ifm-text-color);
  font-weight: 600;
}
```

**Focus Indicators (FR-013)**:
```css
/* Visible focus on all interactive elements */
a:focus,
button:focus,
.menu__link:focus {
  outline: 2px solid var(--ifm-color-primary);
  outline-offset: 2px;
}

/* Skip to main content for keyboard users */
.skip-to-content {
  position: absolute;
  top: -40px;
  left: 0;
  background: var(--ifm-color-primary);
  color: white;
  padding: 8px;
  z-index: 100;
}

.skip-to-content:focus {
  top: 0;
}
```

## Responsive Design

### Decision: CSS Media Queries with Docusaurus Breakpoints

**Chosen Approach**: Mobile-first CSS with Docusaurus standard breakpoints

**Rationale**:
- Docusaurus uses standard breakpoints (576px, 768px, 996px, 1200px)
- FR-008 requires single-column view on <768px screens
- CSS Grid/Flexbox handle layout changes without JavaScript

**Breakpoint Configuration**:
```css
/* Tablet and below */
@media (max-width: 768px) {
  :root {
    --ifm-font-size-base: 16px;
    --ifm-spacing-horizontal: 1rem;
  }

  .navbar__inner {
    flex-wrap: wrap;
  }

  .theme-doc-sidebar-container {
    position: fixed;
    z-index: 200;
  }
}

/* Mobile landscape and below */
@media (max-width: 576px) {
  :root {
    --ifm-font-size-base: 16px;
  }
}
```

## Dark Mode Implementation

### Decision: Docusaurus Native Color Mode

**Chosen Approach**: Leverage Docusaurus built-in color mode system

**Rationale**:
- Docusaurus 3.x has robust theme switching (meets FR-010, FR-011)
- Respects system preference by default (meets acceptance scenario 3)
- Smooth CSS transitions on theme change
- Persists preference in localStorage

**Configuration** (already in docusaurus.config.ts):
```typescript
colorMode: {
  defaultMode: 'light',
  disableSwitch: false,
  respectPrefersColorScheme: true,
}
```

**CSS Transition for Smooth Theme Switching**:
```css
:root,
[data-theme='light'] {
  --ifm-transition-fast: 200ms;
  --ifm-transition-slow: 300ms;
}

/* Smooth transition on color properties */
* {
  transition: background-color 300ms ease, color 300ms ease;
}

/* Reduced motion preference */
@media (prefers-reduced-motion: reduce) {
  * {
    transition: none;
  }
}
```

## Testing Strategy

### Visual Regression Testing
- **Tool**: Playwright with pixelmatch
- **Scope**: Homepage, documentation pages, mobile viewport
- **Frequency**: Every PR, baseline comparison

### Accessibility Testing
- **Tool**: axe-core via @axe-core/react
- **Scope**: All pages, all interactive components
- **Frequency**: Every build, fail on violations

### Manual Testing Checklist
- [ ] Light mode: Verify contrast on all text
- [ ] Dark mode: Verify contrast on all text
- [ ] Mobile view: Verify no horizontal scroll
- [ ] Keyboard navigation: Tab through all interactive elements
- [ ] Screen reader: Verify headings order, ARIA labels
- [ ] Theme toggle: Verify smooth transition, preference persistence
