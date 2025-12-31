# Quickstart: Docusaurus UI Upgrade

**Feature**: 002-ui-upgrade
**Date**: 2025-12-31

## Prerequisites

- Node.js 18.0 or higher
- npm 9.0 or higher
- Git

```bash
# Verify versions
node --version  # v18.x.x or higher
npm --version   # 9.x.x or higher
```

## Installation

Clone the repository and install dependencies:

```bash
git clone https://github.com/physical-ai/physical-ai-textbook.git
cd physical-ai-textbook
npm install
```

## Development

Start the development server:

```bash
npm start
```

This starts a local server at `http://localhost:3000` with hot module replacement.

## Theme Customization Workflow

### Step 1: Edit CSS Variables

All theme customization is done in `src/css/custom.css`. This file overrides Docusaurus default CSS variables.

```css
/* src/css/custom.css */
:root {
  /* Typography - optimized for long-form reading */
  --ifm-font-size-base: 18px;
  --ifm-line-height-base: 1.7;
  --ifm-leading: 1.7;
  --ifm-spacing-horizontal: 2rem;

  /* Colors - Light mode */
  --ifm-color-primary: #1a73e8;
  --ifm-color-primary-dark: #1557b0;
  --ifm-text-color: #1f1f1f;
  --ifm-background-color: #ffffff;
  --ifm-code-background: #f1f3f4;
}

[data-theme='dark'] {
  /* Colors - Dark mode */
  --ifm-color-primary: #8ab4f8;
  --ifm-color-primary-dark: #5c9aff;
  --ifm-text-color: #e8eaed;
  --ifm-background-color: #1a1a1a;
  --ifm-code-background: #1e1e1e;
}
```

### Step 2: Preview Changes

Run the dev server to see changes instantly:

```bash
npm start
```

### Step 3: Test Both Modes

Test the theme in both light and dark modes:
1. Click the theme toggle in the navbar
2. Verify colors change smoothly
3. Check contrast on all text elements
4. Verify code blocks are readable

### Step 4: Test Responsiveness

Test on different screen sizes using browser DevTools:
- Desktop: 1920px, 1440px, 1280px
- Tablet: 768px, 834px
- Mobile: 375px, 414px

## Project Structure

```
src/
├── css/
│   └── custom.css           # Theme customization (EDIT THIS)
├── theme/
│   ├── index.tsx            # Theme entry point
│   ├── Layout.tsx           # Custom layout wrapper
│   ├── Navbar.tsx           # Custom navbar
│   └── Sidebar.tsx          # Custom sidebar
└── components/
    ├── TOC.tsx              # Table of contents
    ├── Breadcrumbs.tsx      # Breadcrumb navigation
    └── CodeBlock.tsx        # Code block enhancements
```

## Testing

### Run All Tests

```bash
npm test
```

### Accessibility Audit

```bash
npm run build && npm run serve
# Then open http://localhost:3000 and run axe DevTools
```

### Visual Regression

For visual regression testing, set up Chromatic:

```bash
npm install --save-dev chromatic
npx chromatic --project-token=<token>
```

### Lighthouse Audit

Run Lighthouse in Chrome DevTools:
1. Open http://localhost:3000
2. Open DevTools (F12)
3. Navigate to Lighthouse tab
4. Run audit with "Navigation" mode
5. Verify scores: Performance 90+, Accessibility 100, Best Practices 100, SEO 100+

## Deployment

### Build for Production

```bash
npm run build
```

Output is generated in the `build/` directory.

### Preview Production Build

```bash
npm run serve
```

### Deploy to GitHub Pages

```bash
npm run build
# Output is in build/ directory
# Deploy using GitHub Actions or manually
```

## Common Customizations

### Change Primary Color

```css
:root {
  --ifm-color-primary: #your-color-here;
  --ifm-color-primary-dark: #darker-shade;
  --ifm-color-primary-light: #lighter-shade;
}
```

### Adjust Typography

```css
:root {
  --ifm-font-size-base: 18px;      /* Base font size */
  --ifm-line-height-base: 1.7;     /* Line height */
  --ifm-heading-font-weight: 600;  /* Heading weight */
}
```

### Customize Code Blocks

```css
:root {
  --ifm-code-font-size: 90%;
  --ifm-code-background: #f1f3f4;
  --ifm-pre-background: #f8f9fa;
  --ifm-pre-border-radius: 8px;
}
```

### Navigation Styling

```css
/* Sidebar active item */
.menu__link--active {
  background-color: var(--ifm-color-primary-lightest);
  border-left: 3px solid var(--ifm-color-primary);
}

/* Focus indicators */
a:focus, button:focus {
  outline: 2px solid var(--ifm-color-primary);
  outline-offset: 2px;
}
```

## Troubleshooting

### Changes Not Appearing

1. Stop the dev server (Ctrl+C)
2. Clear browser cache or do hard refresh (Cmd+Shift+R)
3. Restart: `npm start`

### Colors Not Changing in Dark Mode

Ensure changes are under `[data-theme='dark']` selector:

```css
[data-theme='dark'] {
  --ifm-color-primary: #8ab4f8;  /* Correct */
}

/* Wrong - won't work in dark mode */
.dark-theme {
  --ifm-color-primary: #8ab4f8;
}
```

### Typography Not Applying

Check specificity - Docusaurus uses `html[data-theme='root']`:

```css
html[data-theme='root'] {
  --ifm-font-size-base: 18px;  /* Correct selector */
}
```

## Resources

- [Docusaurus Theming Documentation](https://docusaurus.io/docs/styling/layout)
- [CSS Variables Reference](https://docusaurus.io/docs/styling/layout#styling-your-site-with-css-variables)
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [axe-core Accessibility Testing](https://www.deque.com/axe/)
