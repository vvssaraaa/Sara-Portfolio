import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
// For GitHub Pages in a repo that is not username.github.io, add base: '/repo-name/'
export default defineConfig({ plugins: [react(), tailwindcss()] })