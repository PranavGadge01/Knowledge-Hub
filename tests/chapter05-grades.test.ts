import { readFileSync } from 'node:fs'
import { expect, it } from 'vitest'
import { javaChapter05 } from '../src/content/java/chapter-05'
import { extractSearchText } from '../src/components/search/extract'
import experiments from '../src/content/java/core-java/chapter-05/experiments.json'

it('ties every comparison to a lesson, a real prerequisite and a searchable interview answer', () => {
  expect(experiments).toHaveLength(javaChapter05.sections.length)
  const anchors = javaChapter05.sections.map(section=>section.anchor)
  javaChapter05.sections.forEach(({file,id}, index) => {
    const mdx = readFileSync('src/content/'+file,'utf8')
    expect(mdx.match(/<GradeExperiment topic=\{(\d+)\}/g),id).toEqual(['<GradeExperiment topic={'+(index+1)+'}'])
    const term = mdx.match(/<Term title="[^"]+" href="#([^"]+)"/)
    expect(anchors,id).toContain(term?.[1])
    expect(term?.[1],id).not.toBe(anchors[index])
    expect(mdx.match(/<Doubt title=/g)?.length,id).toBeGreaterThanOrEqual(2)
    for(const fragment of ['<Remember>', '<Interview title=', '<ReasoningCheck>']) expect(mdx,id).toContain(fragment)
    const indexed = extractSearchText(mdx)
    expect(indexed,id).toContain('Interview definition.')
    expect(indexed,id).toContain('Best interview answer')
  })
})

it('changes a single line and maps the explanation to executable source in each variant', () => {
  for (const {code,edit,variants,decoy,question} of experiments) {
    expect(code.split('~'),question).toHaveLength(2)
    expect(variants,question).toHaveLength(2)
    expect(new Set([decoy,...variants.map(v=>v.out)]).size,question).toBe(3)
    expect(variants[0].line,question).not.toBe(variants[1].line)
    for (const {steps,line} of variants) {
      const lines = code.replace('~',()=>line).split('\n')
      expect(lines[edit-1].trim(),question).toBe(line)
      expect(steps.length,question).toBeGreaterThan(1)
      for (const {at,reason} of steps) {
        expect(lines[at-1]?.trim(),question).toBeTruthy()
        expect(reason.trim(),question).toBeTruthy()
      }
    }
  }
})
