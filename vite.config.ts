import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Allow the Mac's Bonjour name (e.g. http://my-mac.local:5173) so the iPhone
// keeps one stable address — localStorage is per address, so a changing IP
// would look like an empty app.
export default defineConfig({
  // Relative URLs so the build works under GitHub Pages' /gym-log/ sub-path.
  base: './',
  plugins: [react()],
  server: { allowedHosts: ['.local'] },
  preview: { allowedHosts: ['.local'] },
})
