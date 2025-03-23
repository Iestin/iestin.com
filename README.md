# Personal Website

A modern, responsive personal website built with TypeScript and Vite, featuring a dynamic photo gallery with Cloudflare integration.

## Features

- Responsive design with modern UI/UX
- TypeScript for enhanced type safety and development experience
- Dynamic photo gallery with filtering capabilities
- Modal view for detailed photo information
- Cloudflare integration for image hosting and API
- Smooth animations and transitions

## Project Structure

```
personal-site-3/
├── src/
│   ├── components/
│   ├── styles/
│   │   └── main.css
│   ├── types/
│   │   └── gallery.ts
│   ├── utils/
│   │   └── gallery.ts
│   └── main.ts
├── public/
│   ├── images/
│   │   └── profile.png
│   └── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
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

- The project uses Vite for fast development and optimized builds
- TypeScript for type safety and better development experience
- CSS modules for scoped styling
- Cloudflare Workers for API and image hosting

## API Integration

The gallery integrates with Cloudflare for image hosting and metadata storage:

- Images are served through Cloudflare Images
- Metadata is stored in Cloudflare KV
- API endpoints are handled by Cloudflare Workers

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details. 