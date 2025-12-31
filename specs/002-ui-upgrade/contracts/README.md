# Contracts: Docusaurus UI Upgrade

**Feature**: 002-ui-upgrade
**Date**: 2025-12-31

## Overview

This feature is a frontend UI customization for a Docusaurus documentation site. There are no external API contracts because all functionality uses Docusaurus's built-in systems.

## Docusaurus Native Hooks

The following Docusaurus hooks and components are used:

| Hook/Component | Purpose | Source |
|----------------|---------|--------|
| `useColorMode()` | Theme toggle and mode detection | `@docusaurus/theme-common` |
| `useSidebarVisibility()` | Sidebar open/closed state | `@docusaurus/theme-common` |
| `useTOC()` | Table of contents data | `@docusaurus/theme-common` |
| `useNavbarMobileMenu()` | Mobile menu state | `@docusaurus/theme-common` |

## LocalStorage Schema

User preferences are stored in browser localStorage:

| Key | Type | Default | Purpose |
|-----|------|---------|---------|
| `theme` | `'light' \| 'dark' \| 'system'` | `'system'` | Theme preference |
| `docusaurus.sidebarCollapsed` | `boolean` | `false` | Sidebar state |
| `docusaurus.lastUpdated` | `number` | - | Timestamp |

## CSS Custom Properties Contract

The theme uses Docusaurus CSS variables with the following namespace:

```css
/* Core typography (FR-001) */
--ifm-font-size-base: 18px;
--ifm-line-height-base: 1.7;
--ifm-leading: 1.7;

/* Colors (FR-004) */
--ifm-color-primary: #1a73e8;
--ifm-text-color: #1f1f1f;
--ifm-background-color: #ffffff;

/* Navigation (FR-005, FR-006, FR-007) */
--ifm-menu-color-background-active: var(--ifm-color-primary-lightest);
```

## Component Swizzles

| Component | Original Location | Override Location | Purpose |
|-----------|-------------------|-------------------|---------|
| `Layout` | @docusaurus/theme-classic | src/theme/Layout.tsx | Layout wrapper |
| `Navbar` | @docusaurus/theme-classic | src/theme/Navbar.tsx | Navbar customization |
| `Sidebar` | @docusaurus/theme-classic | src/theme/Sidebar.tsx | Sidebar styling |
| `TOC` | @docusaurus/theme-classic | src/theme/TOC.tsx | TOC enhancements |

## No External Contracts

This feature does not integrate with:
- External APIs
- Third-party services
- Backend services
- Authentication providers
- Analytics services

All functionality is self-contained within the Docusaurus application.
