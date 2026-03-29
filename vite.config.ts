import fs from 'fs'
import { defineConfig, searchForWorkspaceRoot } from 'vite'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'

const projectRoot = __dirname
const servedProjectRoot = process.cwd()
const realProjectRoot =
  typeof fs.realpathSync.native === 'function'
    ? fs.realpathSync.native(projectRoot)
    : fs.realpathSync(projectRoot)

export default defineConfig({
  plugins: [
    // The React and Tailwind plugins are both required for Make, even if
    // Tailwind is not being actively used – do not remove them
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      // Alias @ to the src directory
      '@': path.resolve(__dirname, './src'),
    },
    // The workspace can be opened through a Windows junction path.
    // Keeping the symlinked path prevents Vite from resolving imports
    // outside the served root during local development.
    preserveSymlinks: true,
  },
  server: {
    fs: {
      allow: Array.from(
        new Set([
          searchForWorkspaceRoot(servedProjectRoot),
          servedProjectRoot,
          projectRoot,
          realProjectRoot,
        ]),
      ),
    },
  },

  // File types to support raw imports. Never add .css, .tsx, or .ts files to this.
  assetsInclude: ['**/*.svg', '**/*.csv'],
})
