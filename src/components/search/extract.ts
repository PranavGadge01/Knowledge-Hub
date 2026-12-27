export function extractSearchText(mdx: string) {
  return mdx.split(/(^```[^\n]*\n[\s\S]*?^```[^\n]*$)/gm).map((part, index) => {
    if (index % 2) {
      const lines = part.split(/\r?\n/)
      const filename = lines[0].match(/\bfilename=([^\s]+)/)?.[1] ?? ''
      return `${filename}\n${lines.slice(1, -1).join('\n')}`
    }
    return part
      .replace(/^(?:import|export)\s+[^\n]+$/gm, '')
      .replace(/<([A-Za-z][\w.]*)\b[^>]*>/g, tag =>
        Array.from(tag.matchAll(/\b(?:alt|title|caption|label)=["']([^"']+)["']/g), match => match[1]).join(' '))
      .replace(/<\/[A-Za-z][\w.]*\s*>/g, '')
      .replace(/!?\[([^\]]+)\]\([^\n)]*\)/g, '$1')
      .replace(/^\s*\|(?:\s*:?-+:?\s*\|)+\s*$/gm, '\n')
      .replace(/^ {0,3}(?:#{1,6}\s+|[-*+]\s+|\d+\.\s+)/gm, '')
      .replace(/(`+|\*\*|__)/g, '')
  }).join('')
}
