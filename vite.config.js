import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Relative base: the build works under any GitHub Pages path
// (https://<user>.github.io/ or https://<user>.github.io/<repo>/).
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: './',
})
