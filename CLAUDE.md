# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a personal portfolio website built as a clean, accessible React single-page application. The project emphasizes simplicity, industry best practices, and serves as a masterclass in web accessibility.

## Development Commands

```bash
npm run dev              # Start development server on port 3000
npm run build           # Build for production
npm run preview         # Preview production build
npm run lint            # Run ESLint
npm run lint:fix        # Run ESLint with auto-fix
npm run format          # Format code with Prettier
```

## Architecture Principles

**Simplicity First:**
- Single-page React application with smooth scroll navigation
- No backend dependencies or API calls
- All assets stored locally in the repository
- Clean, minimal codebase following industry standards

**Accessibility Excellence:**
- WCAG 2.1 AA compliance throughout
- Semantic HTML structure with proper heading hierarchy
- Comprehensive keyboard navigation support
- Screen reader optimizations with ARIA labels
- Focus management and visual focus indicators
- Color contrast ratios meeting accessibility standards
- Alternative text for all images
- Proper form labeling and error handling

**Code Quality Standards:**
- TypeScript with strict configuration
- ESLint + Prettier for consistent formatting
- Component-based architecture with clear separation of concerns
- CSS Modules for scoped styling
- Responsive design with mobile-first approach

## Key Components

**Navigation:**
- Smooth scroll implementation for single-page navigation
- Accessible hamburger menu with proper ARIA states
- Keyboard navigation support with focus management

**Gallery System:**
- Local image storage with optimized formats
- Category-based filtering with accessible controls
- Modal system with keyboard navigation and focus trapping
- Screen reader announcements for dynamic content

**Content Sections:**
- Semantic HTML structure with proper landmarks
- Accessible headings hierarchy (h1 → h2 → h3)
- High contrast text and interactive elements

## Development Guidelines

**When Adding New Features:**
1. Always test with keyboard navigation
2. Verify screen reader compatibility
3. Check color contrast ratios
4. Ensure responsive design works on all devices
5. Test with accessibility tools (axe-core, Lighthouse)

**File Organization:**
- Components in `/src/components/`
- Page sections in `/src/sections/`
- Styles in `/src/styles/` with CSS Modules
- Assets in `/src/assets/` and `/public/`
- Type definitions in `/src/types/`

**Accessibility Requirements:**
- All interactive elements must be keyboard accessible
- Focus indicators must be clearly visible
- Dynamic content changes must be announced to screen readers
- Color cannot be the only means of conveying information
- All images must have meaningful alt text
- Form inputs must have proper labels and error messages

## Error Handling

- Graceful degradation for missing images
- Accessible error messages with proper ARIA live regions
- Fallback content for failed component renders

## Performance Considerations

- Optimized images with appropriate formats and sizes
- Lazy loading for gallery images
- Minimal bundle size with tree shaking
- Efficient CSS with scoped modules