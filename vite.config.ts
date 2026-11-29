import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

function githubPagesAssetPlugin(base: string) {
  return {
    name: 'gh-pages-asset-fix',
    transform(code: string, id: string) {
      if (id.includes('/src/')) {
        return code
          .replaceAll("'/images/", `'${base}images/`)
          .replaceAll('"/images/', `"${base}images/`);
      }
    }
  }
}

// https://vitejs.dev/config/
export default defineConfig({
  base: '/noir-detailing/',
  plugins: [
    githubPagesAssetPlugin('/noir-detailing/'),
    tailwindcss(),
    react()
  ],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
})

