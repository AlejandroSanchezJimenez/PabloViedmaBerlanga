import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Si el repositorio es <usuario>.github.io, cambia base a '/'
  base: '/PabloViedmaBerlanga/',
  plugins: [react(), tailwindcss()],
})
