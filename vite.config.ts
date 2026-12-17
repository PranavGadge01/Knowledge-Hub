import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import mdx from '@mdx-js/rollup'
import tailwind from '@tailwindcss/vite'
import gfm from 'remark-gfm'
import highlight from './scripts/highlight.mjs'

const mdxPlugin = mdx({ remarkPlugins: [gfm], rehypePlugins: [highlight] })

export default defineConfig({
  plugins: [
    {
      ...mdxPlugin,
      enforce: 'pre',
      transform(code, id) {
        const query = id.split('?', 2)[1]
        if (new URLSearchParams(query).has('raw')) return
        return mdxPlugin.transform(code, id)
      },
    },
    react(),
    tailwind(),
  ],
  test: { include: ['tests/**/*.test.ts'] },
  server: { watch: { ignored: ['**/tmp/**', '**/test-results/**', '**/playwright-report/**'] } },
})
