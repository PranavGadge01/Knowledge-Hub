import { createHighlighter } from 'shiki'

let highlighter
const supported = new Set(['java', 'c', 'cpp', 'bash', 'shell', 'powershell', 'xml', 'json', 'javascript', 'typescript', 'sql', 'yaml'])

export default function rehypeHighlight() {
  return async function transform(tree) {
    const pending = []
    function visit(node) {
      if (node.tagName === 'pre' && node.children[0]?.tagName === 'code') {
        const code = node.children[0]
        const raw = code.children.map(child => child.value || '').join('').replace(/\n$/, '')
        const language = code.properties.className?.[0]?.replace('language-', '') || 'text'
        const meta = code.data?.meta || code.properties['data-meta'] || ''
        node.properties = { ...node.properties, 'data-source': raw, 'data-language': language, 'data-meta': meta }
        if (supported.has(language)) pending.push({ code, raw, language })
      } else {
        for (const child of node.children || []) visit(child)
      }
    }
    visit(tree)
    if (pending.length) {
      highlighter ??= createHighlighter({ themes: ['github-light', 'github-dark'], langs: [...supported] })
      const formatter = await highlighter
      for (const { code, raw, language } of pending) {
        const tree = formatter.codeToHast(raw, { lang: language, themes: { light: 'github-light', dark: 'github-dark' }, defaultColor: false })
        code.children = tree.children[0].children[0].children
      }
    }
  }
}
