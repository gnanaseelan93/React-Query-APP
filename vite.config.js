import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import { fileURLToPath } from 'url'
import tailwindcss from "@tailwindcss/vite";

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

export default defineConfig({
  plugins: [tailwindcss(), react()],
  base: '/',
  build: {
    outDir: path.resolve(__dirname, '../wwwroot/dist'),
    emptyOutDir: true,
    rollupOptions: {
      output: {
        entryFileNames: 'assets/index.js',
        chunkFileNames: 'assets/[name].[hash].js',
        assetFileNames: 'assets/[name].[hash][extname]'
      }
    }
  },
  test: {
    globals: true,            // use global test APIs (describe/it/expect)
    environment: 'jsdom',     // simulate browser DOM
    setupFiles: './src/setupTests.js',
    coverage: {
      provider: 'v8',         // 'v8' via @vitest/coverage-v8
      reportsDirectory: './coverage',
      reporter: ['text', 'html'],
      all: true,
      include: ['src/**/*.{js,jsx,ts,tsx}']
    }
  }
})