import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import { studentTrace } from '../src/components/interactive/java-core/student-trace'
import { javaChapter04 } from '../src/content/java/chapter-04'

describe('Student memory trace', () => {
  it('distinguishes an unassigned local, a default field and a completed construction', () => {
    const trace = studentTrace(false)
    expect(trace[1]).toMatchObject({a:'unassigned', objects:[]})
    expect(trace[2]).toMatchObject({a:'unassigned', objects:[{id:'A',marks:0,path:'this'}]})
    expect(trace[3]).toMatchObject({A:70,count:0})
    expect(trace[4].count).toBe(1)
    expect(trace[5]).toMatchObject({a:'A',frame:undefined})
  })

  for (const separate of [false,true]) {
    it('keeps paths consistent when b refers to ' + (separate ? 'B' : 'A'), () => {
      const trace = studentTrace(separate)
      const receiver = separate ? 'B' : 'A'
      const update = trace.find(s => s.line === 9)!
      expect(update.frame?.receiver).toBe(receiver)
      expect(update[receiver]).toBe(75)
      expect(trace[trace.indexOf(update)+1].frame).toBeUndefined()
      expect(trace.find(s => s.line === 15)?.output).toBe(separate ? '70 2' : '75 1')
      const pinned = trace.find(s => s.line === 18)!
      expect(pinned.objects.find(o => o.id === receiver)?.path).toBe('saved')
      if (separate) expect(pinned.objects[0].path).toBe('eligible')
      expect(trace.at(-2)?.objects.map(o => o.path)).toEqual(separate ? ['eligible','eligible'] : ['eligible'])
      expect(trace.at(-1)?.objects).toEqual([])
      expect(trace.at(-1)?.count).toBe(separate ? 2 : 1)
    })
  }
})

it('links each chapter 4 detour to a real lesson and keeps the teaching text searchable', () => {
  for (const section of javaChapter04.sections) {
    const source = readFileSync('src/content/' + section.file,'utf8')
    const term = source.match(/<Term title="[^"]+" href="#([^"]+)"/)
    expect(javaChapter04.sections.some(s => s.anchor === term?.[1]),section.id).toBe(true)
    for (const fragment of ['Interview definition.', '<Doubts>', '<Remember>', '<Interview title=', 'Best interview answer']) {
      expect(source,section.id).toContain(fragment)
    }
  }
})
