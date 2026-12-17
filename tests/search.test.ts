import { describe, expect, it } from 'vitest'
import { searchLibrary } from '../src/components/search/catalog'
import { createSearchIndex, extractSearchText, highlightParts } from '../src/components/search/model'

describe('library search index', () => {
  it('indexes new article bodies, embedded labels and fenced identifiers', () => {
    const text = extractSearchText([
      '### A demonstration',
      '',
      '<Callout kind="doubt" title="Why does a loader delegate?">',
      'An [official source](https://example.com/spec) explains parent delegation.',
      '</Callout>',
      '',
      '```java filename=Loader.java',
      'Class<String> sample = String.class;',
      '```',
    ].join('\n'))
    expect(text).toContain('Why does a loader delegate?')
    expect(text).toContain('Class<String> sample = String.class;')
    expect(text).toContain('Loader.java')
    expect(text).not.toContain('https://example.com/spec')
    const index = createSearchIndex([{ id: 'new-article', title: 'New notes', section: 'Section 1', subject: 'Example', href: '/section#intro', text }])
    expect(index.search('parent delegation')[0]).toMatchObject({ href: '/section#intro', excerpt: expect.stringContaining('parent delegation') })
    expect(index.search('Class<String>')[0].excerpt).toContain('Class<String>')
  })

  it.each([
    ['ClassNotFoundException', 'section-1-13'],
    ['UnsupportedClassVersionError', 'section-1-11'],
    ['JAVA_HOME', 'section-1-5'],
    ['javap', 'section-1-10'],
    ['iload_0', 'section-1-10'],
    ['Metaspace', 'section-1-8'],
  ])('finds %s at a permanent section anchor', (query, anchor) => {
    const hit = searchLibrary(query).find(result => result.href.endsWith(`#${anchor}`))
    expect(hit?.excerpt.toLowerCase()).toContain(query.toLowerCase())
    expect(hit?.subject).toBe('Java Master Notes')
  })

  it('indexes handbook content and original interview prompts', () => {
    expect(searchLibrary('dependency injection').some(hit => hit.href === '/library/java/handbook-guide')).toBe(true)
    expect(searchLibrary('Why is the conventional main method static?')[0].href).toMatch(/\?mode=practice#interview-static-main$/)
  })

  it('keeps fuzzy results, query limits, and literal punctuation safe', () => {
    const index = createSearchIndex([{ id: 'a', title: 'Compilation', subject: 'Java', href: '/a', text: 'Use System.out.println() for output.' }])
    expect(index.search('complation')[0].title).toBe('Compilation')
    expect(index.search('q')).toEqual([])
    expect(index.search('ZZZZZZZZZ')).toEqual([])
    expect(highlightParts('Call System.out.println() here.', 'system.out.println()')).toEqual([
      { text: 'Call ', matching: false }, { text: 'System.out.println()', matching: true }, { text: ' here.', matching: false },
    ])
  })
})
