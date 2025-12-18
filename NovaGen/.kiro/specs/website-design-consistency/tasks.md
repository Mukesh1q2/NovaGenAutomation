# Implementation Plan

- [x] 1. Create design tokens foundation





  - [x] 1.1 Create design-tokens.css file with CSS variables

    - Define color tokens for brand colors (primary orange, secondary blue, accent blue)
    - Define semantic color tokens for light mode (backgrounds, text, borders)
    - Define semantic color tokens for dark mode using .theme-dark selector
    - Define spacing scale tokens (xs through 3xl)
    - Define typography tokens (font sizes, weights, line heights)
    - Define shadow tokens (sm, md, lg, hover)
    - Define border radius tokens
    - _Requirements: 7.1, 7.2, 7.3, 7.4_


  - [x] 1.2 Import design tokens into main styles.css

    - Add @import statement for design-tokens.css at the top of styles.css
    - Verify CSS variables are accessible throughout the application
    - Test variable fallback values
    - _Requirements: 7.1, 7.5_


  - [x] 1.3 Validate design tokens in both themes

    - Toggle between light and dark modes
    - Verify all color tokens render correctly
    - Check spacing tokens are applied properly
    - Ensure typography tokens work as expected
    - _Requirements: 7.4, 9.5_
-

- [x] 2. Implement base button component system




  - [x] 2.1 Create base-components.css file


    - Create file structure for base components
    - Set up imports in styles.css
    - _Requirements: 3.1, 3.2, 3.3_

  - [x] 2.2 Implement base button styles


    - Create .btn base class with common button properties
    - Use design tokens for padding, font size, border radius
    - Add transition effects for smooth interactions
    - Implement focus-visible styles for accessibility
    - _Requirements: 3.1, 3.2, 3.5, 10.5_

  - [x] 2.3 Implement primary button variant


    - Create .btn-primary class with orange filled background
    - Use --brand-primary token for background and border
    - Implement hover state with darker orange and elevation
    - Implement active state with transform
    - Add dark mode styles
    - _Requirements: 3.1, 3.4, 3.5_

  - [x] 2.4 Implement secondary button variants


    - Create .btn-secondary class with blue filled background
    - Create .btn-secondary-outline class with orange outline
    - Implement hover states for both variants
    - Add dark mode styles for both variants
    - _Requirements: 3.2, 3.4, 3.5_

  - [x] 2.5 Implement tertiary button variant


    - Create .btn-tertiary class with outline style
    - Use border color from design tokens
    - Implement hover state with accent color
    - Add dark mode styles
    - _Requirements: 3.3, 3.4, 3.5_

- [x] 3. Implement card component base system






  - [x] 3.1 Create base card styles

    - Create .card base class with background, border, and shadow
    - Use design tokens for border radius, padding, and colors
    - Implement smooth transition for hover effects
    - _Requirements: 8.1, 8.2, 8.3_



  - [x] 3.2 Implement card hover states

    - Add hover styles with elevated shadow
    - Implement transform for subtle lift effect
    - Change border color to accent on hover
    - _Requirements: 8.4_


  - [x] 3.3 Create card sub-components

    - Implement .card-header with consistent padding and border
    - Implement .card-body with flex layout and gap
    - Implement .card-footer with consistent padding and border
    - Create .card-title and .card-description styles
    - _Requirements: 8.1, 8.2, 8.3_


  - [x] 3.4 Add dark mode card styles

    - Apply dark mode background colors
    - Adjust border colors for dark mode
    - Ensure hover states work in dark mode
    - Maintain same spacing in dark mode
    - _Requirements: 8.5, 9.3_

- [x] 4. Implement typography system






  - [x] 4.1 Create heading styles

    - Implement h1 through h6 styles using typography tokens
    - Set consistent font sizes, weights, and line heights
    - Apply proper margin spacing using spacing tokens
    - _Requirements: 6.1, 6.2, 6.4_


  - [x] 4.2 Create text utility classes

    - Create .text-accent class for brand accent color
    - Ensure accent text works in both light and dark modes
    - _Requirements: 6.3, 7.1_


  - [x] 4.3 Add dark mode typography styles

    - Apply dark mode text colors to all heading levels
    - Ensure proper contrast in dark mode
    - Maintain same size hierarchy in dark mode
    - _Requirements: 6.5, 10.2_

- [x] 5. Create composite hero section component




  - [x] 5.1 Create composite-components.css file


    - Create file structure for composite components
    - Set up imports in styles.css
    - _Requirements: 1.1_

  - [x] 5.2 Implement standardized hero section styles


    - Create .hero class with background and padding using tokens
    - Implement .hero-background for decorative background
    - Create .hero-content with max-width and centered layout
    - Use flex layout with consistent gap from design tokens
    - _Requirements: 1.1, 1.2, 5.1, 5.4_

  - [x] 5.3 Implement hero text element styles


    - Create .hero-title with consistent H1 sizing
    - Create .hero-subtitle with proper color and opacity
    - Implement .breadcrumb styles for navigation
    - Ensure single-line heading format
    - _Requirements: 1.2, 1.3, 6.1, 6.2_

  - [x] 5.4 Implement hero actions and features


    - Create .hero-actions with flex layout and gap
    - Implement .hero-features for feature badges
    - Create .feature-badge with consistent padding and styling
    - _Requirements: 1.4, 5.2, 5.3_

  - [x] 5.5 Add dark mode hero styles


    - Apply dark mode background colors
    - Ensure text colors work on dark backgrounds
    - Maintain identical spacing in dark mode
    - Adjust feature badge styling for dark mode
    - _Requirements: 1.5, 5.5, 9.1, 9.2_

- [x] 6. Create composite CTA section component





  - [x] 6.1 Implement standardized CTA section styles

    - Create .cta-section with consistent background color
    - Use section padding tokens for vertical spacing
    - Center content with max-width container
    - _Requirements: 4.1, 4.3_


  - [ ] 6.2 Implement CTA content styles
    - Create .cta-content with flex layout and gap
    - Implement .cta-title with H2 sizing and color
    - Create .cta-description with proper typography
    - Implement .cta-actions with flex layout for buttons
    - _Requirements: 4.3, 4.5_


  - [ ] 6.3 Add dark mode CTA styles
    - Apply dark mode background colors
    - Add subtle border for visual separation
    - Ensure text colors have proper contrast
    - Maintain same spacing in dark mode
    - _Requirements: 4.4, 9.4_

- [x] 7. Standardize logo sizing



  - [x] 7.1 Update logo styles across all pages


    - Set consistent height of 50px for .site-logo
    - Remove Home page specific larger sizing
    - Add smooth opacity transition for hover
    - Test logo appearance on all pages
    - _Requirements: 2.1, 2.2, 2.3_
-

- [x] 8. Refactor Products page hero section



  - [x] 8.1 Update Products page HTML structure


    - Modify hero section to use standardized .hero classes
    - Change multi-line heading to single-line format
    - Move "From Leading Brands" text inline with accent class
    - Ensure breadcrumb navigation is present
    - _Requirements: 1.1, 1.2, 1.3_

  - [x] 8.2 Update Products page hero styling


    - Remove custom hero styles specific to Products page
    - Apply standardized hero component classes
    - Adjust feature badges to use .feature-badge class
    - Fix ISO certification badge padding
    - _Requirements: 1.4, 5.2, 5.3_

  - [x] 8.3 Test Products page hero in both modes


    - Verify hero matches other internal pages
    - Check spacing consistency in light and dark modes
    - Validate text readability and contrast
    - _Requirements: 1.5, 5.5, 9.1_
-

- [x] 9. Refactor button usage across all pages




  - [x] 9.1 Update Home page buttons


    - Replace custom button styles with .btn-primary
    - Update "Learn More" to use .btn-primary
    - Update "Get Quote" to use .btn-secondary-outline
    - Update card buttons to use appropriate button classes
    - _Requirements: 3.1, 3.2, 3.3_


  - [x] 9.2 Update Products page buttons

    - Replace "Explore Products" with .btn-primary
    - Replace "Get Quote" with .btn-secondary-outline
    - Update CTA section buttons to use standardized classes
    - _Requirements: 3.1, 3.2_


  - [x] 9.3 Update Contact page buttons

    - Replace "Call Now" with .btn-primary
    - Replace "Email Us" with .btn-secondary
    - Update form buttons: "Send Message" (.btn-primary), "Clear Form" (.btn-tertiary)
    - _Requirements: 3.1, 3.2, 3.3_


  - [x] 9.4 Update Vision and Certifications page buttons

    - Replace "Get In Touch" with .btn-primary
    - Replace "Learn More About Us" with .btn-secondary-outline
    - Replace "Get Quality Quote" with .btn-primary
    - Replace "View Services" with .btn-secondary-outline
    - _Requirements: 3.1, 3.2_


  - [x] 9.5 Test button consistency across all pages

    - Verify all primary buttons use orange filled style
    - Verify all secondary buttons use blue or orange outline
    - Check hover states work consistently
    - Test buttons in dark mode
    - _Requirements: 3.4, 3.5_

- [x] 10. Refactor CTA sections across all pages





  - [x] 10.1 Update Products page CTA section

    - Apply .cta-section class to CTA container
    - Update heading to use .cta-title
    - Update description to use .cta-description
    - Apply .cta-actions to button container
    - _Requirements: 4.1, 4.2, 4.3, 4.5_


  - [ ] 10.2 Update Contact page CTA section
    - Apply standardized CTA component classes
    - Update background color to match design system
    - Update button styling to use standardized classes
    - _Requirements: 4.1, 4.2, 4.3, 4.5_


  - [ ] 10.3 Update Vision and Certifications CTA sections
    - Apply standardized CTA component classes to both pages
    - Change background colors to consistent dark blue
    - Update button styling to use standardized classes

    - _Requirements: 4.1, 4.2, 4.3, 4.5_

  - [ ] 10.4 Test CTA section consistency
    - Verify all CTA sections have same background color
    - Check button styling is consistent
    - Test in dark mode for proper contrast
    - Validate spacing matches across pages
    - _Requirements: 4.4, 4.5, 9.4_
-

- [x] 11. Apply card base styles across pages







  - [x] 11.1 Update Home page solution cards


    - Apply .card base class to solution cards
    - Use .card-header, .card-body, .card-footer structure
    - Apply .card-title and .card-description classes
    - _Requirements: 8.1, 8.2, 8.3, 8.4_

  - [x] 11.2 Update Products page brand cards


    - Apply .card base class while maintaining brand-specific content
    - Ensure consistent border radius and shadows
    - Apply consistent padding using card tokens
    - Maintain hover effects using card hover styles
    - _Requirements: 8.1, 8.2, 8.3, 8.4_

  - [x] 11.3 Test card consistency


    - Verify all cards have same border radius
    - Check shadow consistency across pages
    - Test hover effects work uniformly
    - Validate cards in dark mode
    - _Requirements: 8.4, 8.5, 9.3_




- [x] 12. Fix spacing inconsistencies






  - [x] 12.1 Audit and fix hero section spacing


    - Verify hero padding uses --hero-padding-y token
    - Check hero element gaps use --hero-gap token
    - Ensure feature badge spacing is consistent
    - _Requirements: 5.1, 5.2, 5.3, 5.4_


  - [x] 12.2 Audit and fix card spacing

    - Verify card padding uses --card-padding token
    - Check card content gaps use --card-gap token
    - Ensure consistent margins between cards
    - _Requirements: 8.3, 9.3_


  - [x] 12.3 Verify dark mode spacing matches light mode


    - Compare spacing in both modes on all pages
    - Fix any discrepancies found
    - Ensure no layout shifts when switching themes
    - _Requirements: 9.1, 9.2, 9.3, 9.4, 9.5_
-

-

- [x] 13. Validate accessibility compliance






  - [x] 13.1 Test color contrast ratios in light mode

    - Use browser DevTools or axe to check all text/background combinations
    - Verify normal text meets 4.5:1 minimum contrast
    - Verify large text meets 3:1 minimum contrast
    - Verify UI components meet 3:1 minimum contrast
    - Document any issues and fix them
    - _Requirements: 10.1, 10.3, 10.4_


  - [x] 13.2 Test color contrast ratios in dark mode

    - Check all text/background combinations in dark mode
    - Verify normal text meets 4.5:1 minimum contrast
    - Verify large text meets 3:1 minimum contrast
    - Verify UI components meet 3:1 minimum contrast
    - Fix any contrast issues found
    - _Requirements: 10.2, 10.3, 10.4_


  - [x] 13.3 Validate focus indicators

    - Test keyboard navigation on all interactive elements
    - Verify visible focus rings appear on all buttons and links
    - Check focus ring contrast meets accessibility standards
    - Ensure focus order is logical
    - _Requirements: 10.5_
- [x] 14. Perform comprehensive testing



- [ ] 14. Perform comprehensive testing

  - [x] 14.1 Visual consistency testing


    - Compare hero sections across all pages (Home, Products, About, Services, Contact, Vision, Certifications)
    - Verify button styling is consistent across all pages
    - Check CTA sections look uniform
    - Validate card components have consistent base styling
    - Verify logo size is consistent
    - Check typography hierarchy is maintained
    - _Requirements: 1.1, 2.1, 3.1, 4.1, 6.1, 8.1_

  - [x] 14.2 Theme switching testing


    - Toggle between light and dark modes on each page
    - Verify spacing remains identical in both modes
    - Check color contrast in both modes
    - Ensure no layout shifts occur
    - Validate all components render correctly in both themes
    - _Requirements: 1.5, 3.4, 4.4, 8.5, 9.1, 9.5_

  - [x] 14.3 Responsive testing


    - Test on mobile breakpoints (320px, 375px, 414px)
    - Test on tablet breakpoints (768px, 1024px)
    - Test on desktop breakpoints (1280px, 1920px)
    - Verify components adapt properly at all sizes
    - Check button and card layouts on small screens
    - _Requirements: All_

  - [x] 14.4 Cross-browser testing


    - Test in Chrome/Edge (Chromium)
    - Test in Firefox
    - Test in Safari
    - Test on mobile browsers (iOS Safari, Chrome Mobile)
    - Document and fix any browser-specific issues
    - _Requirements: All_

  - [x] 14.5 Fix any remaining issues


    - Address bugs found during testing
    - Adjust colors if contrast is insufficient
    - Fine-tune spacing if inconsistencies remain
    - Optimize hover and focus states
    - _Requirements: All_
