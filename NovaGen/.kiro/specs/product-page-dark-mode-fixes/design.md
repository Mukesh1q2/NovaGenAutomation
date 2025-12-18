# Design Document: Product Page Dark Mode Fixes

## Overview

This design document outlines the technical approach to fix visibility and design issues on the products page when dark mode is enabled. The solution involves adding comprehensive dark mode CSS rules to ensure all elements have proper contrast, visibility, and visual hierarchy when the `.theme-dark` class is applied to the HTML element.

### Current State Analysis

The website uses a CSS variable-based theming system where:
- Light theme variables are defined in `:root`
- Dark theme variables are defined in `.theme-dark` selector
- JavaScript toggles the `.theme-dark` class on the `<html>` element
- Theme preference is stored in localStorage

**Current Problems:**
1. Many product page elements lack `.theme-dark` specific styling rules
2. Text colors don't have sufficient contrast in dark mode
3. Product cards use light theme colors even in dark mode
4. Buttons and interactive elements have poor visibility
5. Brand statistics and metrics are hard to read
6. Hero section doesn't adapt properly to dark theme
7. SVG icons and patterns need color adjustments

## Architecture

### CSS Structure

The fix will be implemented across three CSS files:
1. `site/assets/css/styles.css` - Base dark mode variables and global styles
2. `site/assets/css/modern-products-styles.css` - Product page specific dark mode rules
3. `site/assets/css/enhanced-products-styles.css` - Enhanced content dark mode rules

### Theming Strategy

We'll use a cascading approach:
```
:root (light theme variables)
  ↓
.theme-dark (dark theme variable overrides)
  ↓
.theme-dark .specific-element (component-specific dark mode rules)
```

## Components and Interfaces

### 1. CSS Variables Enhancement

**Dark Theme Color Palette:**
```css
.theme-dark {
  /* Background Colors */
  --bg: #1a1a2e;
  --card-bg: #16213e;
  --muted: #16213e;
  
  /* Text Colors */
  --text: #ffffff;
  --text-muted: #e0e0e0;
  --text-light: #ffffff;
  
  /* Border and Shadow */
  --border: rgba(243, 156, 18, 0.2);
  --card-shadow: rgba(0, 0, 0, 0.4);
  
  /* Interactive States */
  --hover-bg: rgba(243, 156, 18, 0.1);
  
  /* Brand Colors (adjusted for dark mode) */
  --siemens-blue: #00cccc;
  --mitsubishi-purple: #a855f7;
  --delta-green: #66bb6a;
  --yaskawa-orange: #ffb74d;
  --omron-red: #ef5350;
  --control-panel-teal: #26a69a;
  --customized-pink: #ec407a;
}
```

### 2. Product Card Component

**Structure:**
```
.product-card
  ├── .card-background-pattern
  ├── .card-header
  │   ├── .brand-icon (SVG)
  │   ├── .brand-title
  │   └── .category-badge
  ├── .card-content
  │   ├── .brand-description
  │   ├── .product-highlights
  │   │   └── .highlight-item (multiple)
  │   └── .brand-stats
  │       └── .stat (multiple)
  └── .card-actions
      └── .btn-block
```

**Dark Mode Styling:**
```css
.theme-dark .product-card {
  background: var(--card-bg);
  border-color: rgba(243, 156, 18, 0.2);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.4);
}

.theme-dark .product-card:hover {
  border-color: var(--brand-accent);
  box-shadow: 0 15px 40px rgba(243, 156, 18, 0.3);
}

.theme-dark .brand-title {
  color: var(--brand-accent);
}

.theme-dark .brand-description {
  color: var(--text-muted);
}

.theme-dark .category-badge {
  background: var(--brand-accent);
  color: var(--bg);
}
```

### 3. Hero Section Component

**Structure:**
```
.modern-hero
  ├── .hero-background
  │   └── .hero-pattern
  └── .hero-content
      ├── .hero-badge
      ├── .hero-title
      ├── .hero-subtitle
      ├── .hero-features
      │   └── .feature-item (multiple)
      └── .hero-actions
          └── .btn (multiple)
```

**Dark Mode Styling:**
```css
.theme-dark .modern-hero {
  background: linear-gradient(135deg, #16213e 0%, #1a1a2e 100%);
}

.theme-dark .hero-title {
  color: var(--text);
  text-shadow: 0 2px 10px rgba(243, 156, 18, 0.3);
}

.theme-dark .hero-subtitle {
  color: var(--text-muted);
}

.theme-dark .feature-item {
  background: rgba(243, 156, 18, 0.15);
  border: 1px solid rgba(243, 156, 18, 0.3);
}
```

### 4. Button Component

**Dark Mode Styling:**
```css
.theme-dark .btn-primary {
  background: var(--brand-accent);
  border-color: var(--brand-accent);
  color: var(--bg);
}

.theme-dark .btn-primary:hover {
  background: var(--brand-accent-dark);
  border-color: var(--brand-accent-dark);
  color: var(--bg);
}

.theme-dark .btn-secondary {
  background: transparent;
  border-color: var(--brand-accent);
  color: var(--brand-accent);
}

.theme-dark .btn-secondary:hover {
  background: var(--brand-accent);
  color: var(--bg);
}
```

### 5. Statistics Component

**Dark Mode Styling:**
```css
.theme-dark .stat-number {
  color: var(--brand-accent);
}

.theme-dark .stat-label {
  color: var(--text-muted);
}

.theme-dark .brand-stats {
  background: linear-gradient(135deg, 
    rgba(243, 156, 18, 0.1), 
    rgba(243, 156, 18, 0.05));
  border-color: rgba(243, 156, 18, 0.2);
}
```

### 6. Highlight Items Component

**Dark Mode Styling:**
```css
.theme-dark .highlight-item {
  background: rgba(243, 156, 18, 0.08);
  border: 1px solid rgba(243, 156, 18, 0.15);
}

.theme-dark .highlight-item:hover {
  background: rgba(243, 156, 18, 0.15);
  border-color: rgba(243, 156, 18, 0.3);
}

.theme-dark .highlight-item span:last-child {
  color: var(--text);
}
```

### 7. Section Headers Component

**Dark Mode Styling:**
```css
.theme-dark .section-title {
  color: var(--text);
}

.theme-dark .section-title::after {
  background: linear-gradient(90deg, 
    var(--brand-accent), 
    var(--brand-blue));
}

.theme-dark .section-subtitle {
  color: var(--text-muted);
}
```

### 8. Gallery Component

**Dark Mode Styling:**
```css
.theme-dark .gallery-item {
  border-color: rgba(243, 156, 18, 0.2);
}

.theme-dark .gallery-item:hover {
  border-color: var(--brand-accent);
}

.theme-dark .gallery-placeholder {
  background: linear-gradient(135deg, 
    var(--card-bg) 0%, 
    var(--muted) 100%);
  border-color: rgba(243, 156, 18, 0.2);
}

.theme-dark .placeholder-icon {
  color: var(--brand-accent);
}
```

### 9. CTA Section Component

**Dark Mode Styling:**
```css
.theme-dark .cta-card {
  background: linear-gradient(135deg, 
    #16213e 0%, 
    #1a1a2e 100%);
  border: 1px solid rgba(243, 156, 18, 0.3);
}

.theme-dark .cta-content h3 {
  color: var(--text);
}

.theme-dark .cta-content p {
  color: var(--text-muted);
}

.theme-dark .cta-feature {
  background: rgba(243, 156, 18, 0.15);
  border-color: rgba(243, 156, 18, 0.3);
}
```

### 10. SVG Icon Adjustments

**Dark Mode Styling:**
```css
.theme-dark .brand-icon svg circle[fill] {
  fill: var(--brand-accent);
  opacity: 0.15;
}

.theme-dark .brand-icon svg path[stroke],
.theme-dark .brand-icon svg path[fill] {
  stroke: var(--brand-accent);
  fill: var(--brand-accent);
}
```

## Data Models

### Theme State Model

```javascript
{
  theme: 'light' | 'dark',
  preference: 'system' | 'manual',
  timestamp: Date
}
```

### CSS Variable Model

```javascript
{
  colorScheme: {
    background: string,
    text: string,
    accent: string,
    border: string,
    shadow: string
  },
  brandColors: {
    siemens: string,
    mitsubishi: string,
    delta: string,
    yaskawa: string,
    omron: string,
    controlPanel: string,
    customized: string
  }
}
```

## Error Handling

### Fallback Strategies

1. **Missing CSS Variables:**
   - Provide fallback color values in CSS
   - Example: `color: var(--text, #ffffff);`

2. **Browser Compatibility:**
   - Use `@supports` queries for advanced features
   - Provide graceful degradation for older browsers

3. **Theme Toggle Failures:**
   - Default to light theme if localStorage is unavailable
   - Catch and log JavaScript errors

### Contrast Validation

All color combinations will be validated against WCAG AA standards:
- Normal text: minimum 4.5:1 contrast ratio
- Large text: minimum 3:1 contrast ratio
- Interactive elements: minimum 3:1 contrast ratio

## Testing Strategy

### Visual Testing

1. **Manual Testing:**
   - Toggle dark mode on/off
   - Verify all product cards are visible
   - Check button states (normal, hover, focus)
   - Verify text readability
   - Test on different screen sizes

2. **Browser Testing:**
   - Chrome/Edge (Chromium)
   - Firefox
   - Safari
   - Mobile browsers (iOS Safari, Chrome Mobile)

### Automated Testing

1. **Contrast Checking:**
   - Use browser DevTools accessibility checker
   - Validate contrast ratios programmatically

2. **Visual Regression:**
   - Take screenshots in light and dark modes
   - Compare before/after implementations

### Test Cases

| Test Case | Expected Result |
|-----------|----------------|
| Toggle to dark mode | All elements use dark theme colors |
| Product card visibility | Cards have clear borders and shadows |
| Button hover states | Buttons show clear visual feedback |
| Text readability | All text meets WCAG AA contrast standards |
| Hero section | Background and text are properly styled |
| Statistics display | Numbers and labels are clearly visible |
| Gallery items | Images and captions are visible |
| CTA sections | Call-to-action elements stand out |
| Mobile responsive | Dark mode works on all screen sizes |
| Theme persistence | Theme choice persists across page loads |

## Implementation Approach

### Phase 1: Core Dark Mode Rules
1. Update CSS variables in `.theme-dark` selector
2. Add global dark mode rules for common elements
3. Test basic functionality

### Phase 2: Component-Specific Styling
1. Add dark mode rules for product cards
2. Style hero section for dark mode
3. Update button and interactive element styles
4. Test component visibility

### Phase 3: Fine-Tuning
1. Adjust SVG icon colors
2. Fine-tune hover and focus states
3. Optimize shadows and borders
4. Validate contrast ratios

### Phase 4: Testing and Validation
1. Perform visual testing across browsers
2. Test responsive behavior
3. Validate accessibility standards
4. Fix any remaining issues

## Performance Considerations

1. **CSS Specificity:**
   - Use minimal specificity for dark mode rules
   - Avoid `!important` declarations

2. **Selector Efficiency:**
   - Group related dark mode rules
   - Use CSS variables for repeated values

3. **Paint Performance:**
   - Minimize use of expensive properties (box-shadow, gradients)
   - Use `will-change` sparingly for animated elements

4. **File Size:**
   - Estimated additional CSS: ~5-8KB
   - Minimal impact on page load time

## Accessibility Compliance

### WCAG 2.1 Level AA Requirements

1. **Contrast Ratios:**
   - Normal text: 4.5:1 minimum
   - Large text (18pt+): 3:1 minimum
   - UI components: 3:1 minimum

2. **Focus Indicators:**
   - Visible focus rings on all interactive elements
   - Minimum 2px outline with sufficient contrast

3. **Color Independence:**
   - Information not conveyed by color alone
   - Patterns and text labels supplement color coding

### Testing Tools

- Chrome DevTools Lighthouse
- WAVE Browser Extension
- axe DevTools
- Contrast Checker tools

## Browser Compatibility

### Supported Browsers

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- iOS Safari 14+
- Chrome Mobile 90+

### CSS Features Used

- CSS Custom Properties (Variables) - 96% support
- CSS Gradients - 98% support
- CSS Transitions - 99% support
- CSS Flexbox - 99% support
- CSS Grid - 98% support

All features have excellent browser support and don't require polyfills.

## Maintenance Guidelines

### Adding New Components

When adding new components to the products page:
1. Define light theme styles first
2. Add corresponding `.theme-dark` rules
3. Test in both themes
4. Validate contrast ratios
5. Document any special considerations

### Updating Colors

When updating brand or theme colors:
1. Update CSS variables in both `:root` and `.theme-dark`
2. Test all affected components
3. Re-validate contrast ratios
4. Update documentation

### Code Organization

```
site/assets/css/
├── styles.css (base styles + dark mode variables)
├── modern-products-styles.css (product page + dark mode)
└── enhanced-products-styles.css (enhanced content + dark mode)
```

Keep dark mode rules close to their light mode counterparts for easier maintenance.
