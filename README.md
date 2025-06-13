# Personal Website

A modern, responsive personal website built with React, TypeScript, and Vite. Features a clean, accessible design with a dynamic photo gallery and smooth navigation.

## Features

- Responsive design optimized for desktop and mobile
- React with TypeScript for enhanced type safety and development experience
- Dynamic photo gallery with category filtering
- Modal view for detailed photo information
- Accessibility-first design following WCAG 2.1 guidelines
- Smooth animations and transitions
- Local image hosting for fast loading

## Project Structure

```
iestin-evans-portfolio/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Footer.tsx
│   │   └── Navbar.tsx
│   ├── sections/           # Page sections
│   │   ├── About.tsx
│   │   ├── Experience.tsx
│   │   ├── Gallery.tsx
│   │   └── Home.tsx
│   ├── styles/             # Global styles and themes
│   ├── data/               # Static data (gallery items)
│   ├── assets/             # Images and static assets
│   └── types/              # TypeScript type definitions
├── public/                 # Static assets served directly
├── package.json
├── biome.json             # Biome configuration for linting/formatting
├── tsconfig.json          # TypeScript configuration
├── vite.config.ts         # Vite build configuration
└── README.md
```

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start development server:
   ```bash
   npm run dev
   ```

3. Build for production:
   ```bash
   npm run build
   ```

4. Preview production build:
   ```bash
   npm run preview
   ```

## Development

- **Build Tool**: Vite for fast development and optimized builds
- **Framework**: React 18 with TypeScript for type safety
- **Styling**: CSS modules for scoped component styling
- **Code Quality**: Biome for fast linting and formatting
- **Accessibility**: WCAG 2.1 AA compliance throughout

## Available Scripts

```bash
npm run dev        # Start development server
npm run build      # Build for production
npm run preview    # Preview production build
npm run lint       # Run Biome linter
npm run lint:fix   # Run Biome linter with auto-fix
npm run format     # Format code with Biome
npm run check      # Run Biome check (lint + format)
```

## Accessibility Features

- Semantic HTML structure with proper landmarks
- Keyboard navigation support
- Screen reader optimizations
- High contrast ratios for text and interactive elements
- Alternative text for all images
- Focus management for modals and navigation

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details. 