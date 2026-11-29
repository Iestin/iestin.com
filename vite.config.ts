import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// A relative base lets the same build work at iestin.com and at a GitHub Pages project URL.
export default defineConfig({ base: './', plugins: [react()] });
