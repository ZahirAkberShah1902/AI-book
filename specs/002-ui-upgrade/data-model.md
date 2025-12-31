# Data Model: Theme Configuration

**Feature**: 002-ui-upgrade
**Date**: 2025-12-31
**Status**: Approved

## Overview

This document defines the data structures for theme configuration and user preferences. Since this is a UI customization, data models represent configuration schemas rather than persistent data.

## Theme Configuration Schema

### ThemePalette

Defines color values for a single theme mode (light or dark).

```typescript
interface ThemePalette {
  // Primary brand colors
  primary: string;           // e.g., '#1a73e8'
  primaryDark: string;       // e.g., '#1557b0'
  primaryLight: string;      // e.g., '#5e97f6'

  // Background colors
  background: string;        // e.g., '#ffffff' or '#1a1a1a'
  surface: string;           // e.g., '#f8f9fa' or '#2d2d2d'
  codeBackground: string;    // e.g., '#f1f3f4' or '#1e1e1e'

  // Text colors
  text: string;              // e.g., '#1f1f1f' or '#e8eaed'
  textMuted: string;         // e.g., '#5f6368' or '#9aa0a6'

  // Border and divider colors
  border: string;            // e.g., '#dadce0' or '#3c4043'
  divider: string;           // e.g., '#e8eaed' or '#3c4043'

  // Status colors
  success: string;           // e.g., '#34a853'
  warning: string;           // e.g., '#fbbc04'
  error: string;             // e.g., '#ea4335'
  info: string;              // e.g., '#4285f4'
}
```

### TypographySettings

Defines typography configuration for optimal readability.

```typescript
interface TypographySettings {
  // Font families
  fontFamilyBase: string;    // e.g., '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto'
  fontFamilyMonospace: string; // e.g., 'ui-monospace, SFMono-Regular, Menlo'

  // Font sizes (rem-based for accessibility)
  fontSizeBase: string;      // e.g., '18px' (minimum 16px)
  fontSizeSmall: string;     // e.g., '14px'
  fontSizeLarge: string;     // e.g., '20px'
  fontSizeH1: string;        // e.g., '2rem'
  fontSizeH2: string;        // e.g., '1.75rem'
  fontSizeH3: string;        // e.g., '1.5rem'
  fontSizeH4: string;        // e.g., '1.25rem'
  fontSizeCode: string;      // e.g., '90%'

  // Line heights
  lineHeightBase: number;    // e.g., 1.7 (1.6-1.8 range)
  lineHeightHeading: number; // e.g., 1.3

  // Spacing
  spacingHorizontal: string; // e.g., '2rem'
  spacingVertical: string;   // e.g., '1rem'
  paragraphMargin: string;   // e.g., '1em'
}
```

### NavigationSettings

Defines navigation component behavior.

```typescript
interface NavigationSettings {
  sidebar: {
    collapsedByDefault: boolean;
    hideable: boolean;
    autoCollapse: boolean;
  };
  tableOfContents: {
    minHeadingLevel: number; // e.g., 2
    maxHeadingLevel: number; // e.g., 4
    sticky: boolean;
  };
  breadcrumbs: {
    showHome: boolean;
    showCurrentPage: boolean;
  };
}
```

### ThemeConfiguration

Root configuration object combining all settings.

```typescript
interface ThemeConfiguration {
  id: string;                    // e.g., 'physical-ai-theme'
  version: string;               // e.g., '1.0.0'
  light: ThemePalette;
  dark: ThemePalette;
  typography: TypographySettings;
  navigation: NavigationSettings;
}
```

## User Preferences Schema

### UserPreferences

Persists user UI preferences in localStorage.

```typescript
interface UserPreferences {
  theme: 'light' | 'dark' | 'system';  // Default: 'system'
  sidebarCollapsed: boolean;           // Default: false
  tocCollapsed: boolean;               // Default: false
  lastUpdated: number;                 // Unix timestamp
  reducedMotion: boolean;              // From system preference
  highContrast: boolean;               // Manual override
}
```

### LocalStorage Keys

| Key | Type | Description |
|-----|------|-------------|
| `theme` | string | User's theme preference |
| `docusaurus.sidebarCollapsed` | string | Sidebar collapsed state |
| `docusaurus.lastUpdated` | number | Last preference update timestamp |

## Validation Rules

### Contrast Requirements (WCAG 2.1 AA)

All text colors MUST meet minimum contrast ratios:

| Context | Minimum Ratio | Example Colors |
|---------|---------------|----------------|
| Body text on background | 4.5:1 | `#1f1f1f` on `#ffffff` |
| Large text (18px+ bold) | 3:1 | `#1f1f1f` on `#ffffff` |
| Code text on code background | 4.5:1 | `#1f1f1f` on `#f1f3f4` |
| Links on background | 3:1 | `#1a73e8` on `#ffffff` |

### Typography Rules

- Base font size: minimum 16px (18px recommended)
- Line height: 1.5 minimum, 1.7 recommended for body text
- Paragraph spacing: minimum 1em margin
- Code font: monospace, 90-95% of base size

## Relationships

```
ThemeConfiguration
├── light: ThemePalette
├── dark: ThemePalette
├── typography: TypographySettings
└── navigation: NavigationSettings

UserPreferences
├── theme (overrides ThemeConfiguration default)
├── sidebarCollapsed (local state)
└── tocCollapsed (local state)
```

## CSS Custom Properties Mapping

Theme configuration maps to CSS variables:

```css
:root {
  /* Colors - Light */
  --ifm-color-primary: #1a73e8;
  --ifm-color-primary-dark: #1557b0;
  --ifm-color-primary-light: #5e97f6;
  --ifm-background-color: #ffffff;
  --ifm-text-color: #1f1f1f;

  /* Typography */
  --ifm-font-size-base: 18px;
  --ifm-line-height-base: 1.7;
  --ifm-font-family-base: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto;

  /* Spacing */
  --ifm-spacing-horizontal: 2rem;
}

[data-theme='dark'] {
  /* Colors - Dark */
  --ifm-color-primary: #8ab4f8;
  --ifm-color-primary-dark: #5c9aff;
  --ifm-color-primary-light: #b9d3ff;
  --ifm-background-color: #1a1a1a;
  --ifm-text-color: #e8eaed;
}
```
