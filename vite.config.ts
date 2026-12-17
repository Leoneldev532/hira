import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Chemins relatifs : le site peut être servi depuis n'importe quel dossier.
  base: './',
  plugins: [react(), tailwindcss()],
})
