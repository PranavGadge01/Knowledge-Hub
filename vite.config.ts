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
