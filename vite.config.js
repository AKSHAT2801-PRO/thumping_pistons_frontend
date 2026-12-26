import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Hosting in a sub-folder (for example GitHub Pages)? Set base to '/folder-name/'.
  base: '/',
})
