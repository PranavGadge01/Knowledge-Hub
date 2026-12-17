import type { MDXContent } from 'mdx/types'
import { chapters, subjects, validateRegistry } from './library'

const articles = import.meta.glob<MDXContent>('./**/*.mdx', { import: 'default' })
validateRegistry(subjects, chapters, new Set(Object.keys(articles).map(key => key.slice(2))))

export function loadArticle(file: string) {
  const loader = articles[`./${file}`]
  if (!loader) throw new Error(`Missing article: ${file}`)
  return loader()
}
