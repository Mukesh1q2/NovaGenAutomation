# NovaGen Automation Website - AI Development Guide

## Project Overview

NovaGen Automation Systems & Solution website showcasing industrial automation products and solutions. Built with pure HTML, CSS, and JavaScript, focusing on modern design patterns and accessibility.

## Architecture & Structure

### Core Components
- `site/` - Main website directory
  - `assets/css/` - Modular CSS with base, enhanced, and modern product styles
  - `assets/js/` - Vanilla JavaScript functionality
  - `assets/img/` - Image assets including product gallery

### Key Design Patterns

#### 1. Theme System
- Dual theme (light/dark) using CSS variables
- Theme preference stored in localStorage
- Example in `assets/css/styles.css`:
```css
:root {
  --brand-blue: #224488;
  --brand-orange: #F7A800;
  --background-dark: #6A6268;
}
```

#### 2. Component Architecture
- Card-based layouts with consistent styling
- Responsive grid system using CSS Grid/Flexbox
- Nested BEM-style class naming (e.g., `.brand-intro`, `.brand-intro__content`)

## Development Workflows

### Local Development
1. Use VS Code with Live Server extension
2. Open `site/index.html` in Live Server
3. Changes auto-refresh in browser

### CSS Conventions
- Follow existing CSS structure:
  1. Base styles (styles.css)
  2. Enhanced styles (enhanced-products-styles.css)
  3. Modern styles (modern-products-styles.css)
- Maintain dark theme compatibility using `[data-theme="dark"]` selectors

### Image Handling
- Product images in `/assets/img/gallery/`
- Use consistent naming: `brand_product_##.jpg`
- Implement lazy loading for gallery images

## Critical Paths & Integrations

### Form Handling
- Contact form uses Formspree.io integration
- Fallback to mailto: links if Formspree not configured
- Form validation in vanilla JavaScript

### SEO Implementation
- Structured meta tags in each page's head
- Schema.org markup for products
- Open Graph tags for social sharing

## Common Tasks

### Adding New Products
1. Add product images to `/assets/img/gallery/`
2. Update `products.html` with product grid items
3. Maintain consistent card structure:
```html
<div class="gallery-item">
    <img src="/assets/img/gallery/product.jpg" alt="Product Name" loading="lazy">
    <div class="gallery-caption">Product Description</div>
</div>
```

### Theme Modifications
1. Update CSS variables in `styles.css`
2. Test in both light and dark modes
3. Verify responsive breakpoints (mobile, tablet, desktop)

## Performance Considerations

### Image Optimization
- Compress product images before upload (max 100KB)
- Use appropriate image dimensions for cards (250px height)
- Implement lazy loading for gallery images

### CSS Loading
- Critical CSS inlined in head
- Non-critical styles loaded with async pattern
- Minimize repaints with transform/opacity animations

## Accessibility Standards

- Maintain ARIA labels and roles
- Ensure keyboard navigation works
- Color contrast meets WCAG AA standards
- Semantic HTML structure

## Testing Requirements

- Cross-browser testing (Chrome, Firefox, Safari, Edge)
- Mobile responsive testing
- Theme switch functionality
- Form validation and submission
- Gallery modal interaction

---

Created by GitHub Copilot. Last updated: November 3, 2025