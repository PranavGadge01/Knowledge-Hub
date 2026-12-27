import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { normalizePath } from 'vite'
import { extractSearchText } from './src/components/search/extract'
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import mdx from '@mdx-js/rollup'
import tailwind from '@tailwindcss/vite'
import gfm from 'remark-gfm'
import highlight from './scripts/highlight.mjs'

// Explicit JSX images bypass MDX's img component map. Give lesson figures the same viewer as Markdown images.
function lessonImages() {
  return (tree: import('mdast').Root) => {
    function visit(node: import('mdast').Nodes) {
      if ((node.type === 'mdxJsxFlowElement' || node.type === 'mdxJsxTextElement') && node.name === 'img') {
        node.name = 'LessonImage'
      }
      if ('children' in node) node.children.forEach(visit)
    }
    visit(tree)
  }
}

const mdxPlugin = mdx({ remarkPlugins: [gfm, lessonImages], rehypePlugins: [highlight] })

export default defineConfig({
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          // One cacheable text chunk per chapter, separate from rendered MDX.
          if (!id.includes('.mdx?passages')) return
          const chapter = id.match(/\/chapter-(\d+)\//)?.[1]
          return 'passages-' + (chapter ?? 'guide')
        },
      },
    },
  },
  plugins: [
    {
      name: 'lesson-search-text',
      enforce: 'pre',
      async load(id) {
        const [file, query] = id.split('?')
        if (!file.endsWith('.mdx') || !new URLSearchParams(query).has('passages')) return
        if (!normalizePath(resolve(file)).startsWith(normalizePath(resolve('src/content')) + '/')) return
        const raw = await readFile(file, 'utf8')
        const passages = extractSearchText(raw).split(/\n\s*\n/)
          .map(text => text.trim().replace(/\s+/g, ' ')).filter(Boolean)
        return 'export default ' + JSON.stringify(passages.join('\n\n'))
      },
    },
    {
      ...mdxPlugin,
      enforce: 'pre',
      transform(code, id) {
        const query = id.split('?', 2)[1]
        const params = new URLSearchParams(query)
        if (params.has('raw') || params.has('passages')) return
        return mdxPlugin.transform(code, id)
      },
    },
    react(),
    tailwind(),
  ],
  test: { include: ['tests/**/*.test.ts'] },
  server: { watch: { ignored: ['**/tmp/**', '**/test-results/**', '**/playwright-report/**'] } },
})
