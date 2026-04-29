import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  plugins: [react()],
  // Uses '/' for local dev, and '/NodeJS/' for GitHub pages deployment
  base: command === 'build' ? '/NodeJS/' : '/',
}))

