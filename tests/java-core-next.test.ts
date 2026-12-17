import { describe, expect, it } from 'vitest'
import { javaChapter04 } from '../src/content/java/chapter-04'
import { javaChapter05 } from '../src/content/java/chapter-05'
import * as assessment04 from '../src/content/java/core-java/chapter-04/assessment'
import * as assessment05 from '../src/content/java/core-java/chapter-05/assessment'
import {
  budget, bytecodeFrames, configAction, configStart, heapAfterSweep, labStart, largestFreeRun,
  memoryLab, reachEdges, reachable, retainedEntries, youngCollection, youngStart,
} from '../src/components/interactive/java-core/memory-model'
import {
  builderCapacity, concatCost, javaStrip, listTypes, mayCopy, parseJavaInt, processScores, reverseBuilder,
  scoreInput, unicodeInfo, wildcardAllowed,
} from '../src/components/interactive/java-core/text-model'

describe('Chapter 4 JVM models', () => {
  it('executes all six bytecode instructions with signed overflow and three local slots', () => {
    const frames = bytecodeFrames(10,20)
    expect(frames.map(frame => frame.stack)).toEqual([[],[10],[10,20],[30],[],[30],[]])
    expect(frames[4].sum).toBe(30)
    expect(frames[6].result).toBe(30)
    expect(bytecodeFrames(2147483647,1).at(-1)?.result).toBe(-2147483648)
  })

  it('distinguishes constant access and loading from one-time class initialization', () => {
    const constant = configAction(configStart,'constant')
    expect(constant).toMatchObject({ loaded:false, initialized:false })
    const loaded = configAction(constant,'load')
    expect(loaded).toMatchObject({ loaded:true, initialized:false })
    const active = configAction(configAction(loaded,'field'),'field')
    expect(active.output).toEqual(['100','Class loaded','Config initialized','30','30'])
  })

  it('traces from roots, including independently rooted objects and isolated cycles', () => {
    expect([...reachable(reachEdges)].sort()).toEqual(['A','B','C'])
    expect([...reachable(reachEdges.slice(1))]).toEqual(['C'])
    expect(reachable([['A','B'],['B','A']]).size).toBe(0)
    expect(reachable(reachEdges,['A']).has('B')).toBe(false)
  })

  it('preserves sweep gaps and computes contiguous free capacity', () => {
    const slots = heapAfterSweep(['A','C','D','G'])
    expect(slots).toEqual(['A','','C','D','','','G',''])
    expect(largestFreeRun(slots)).toBe(2)
    expect(largestFreeRun(['A','C','D','G','','','',''])).toBe(4)
  })

  it('alternates survivor spaces and promotes after three survivals', () => {
    const one = youngCollection(youngStart,3)
    const two = youngCollection(one,3)
    const three = youngCollection(two,3)
    expect([one.region,two.region,three.region]).toEqual(['S0','S1','Old'])
    expect(youngCollection({...one,live:false},3).region).toBe('Reclaimed')
    expect(youngCollection(three,3)).toBe(three)
  })

  it('calculates cache limits and the modeled JVM budget', () => {
    expect(retainedEntries(41,true)).toBe(10)
    expect(retainedEntries(41,false)).toBe(41)
    expect(budget(2048,1024,100,1,300)).toEqual({stacks:100,modeled:1424,remaining:624})
    expect(budget(1024,1024,100,1,300).remaining).toBe(-400)
  })

  it('keeps unreachable blocks occupied until collection', () => {
    const first = memoryLab(labStart,{action:'allocate',count:10,bounded:true})
    expect(first).toMatchObject({retained:8,garbage:2,requests:10})
    const cleared = memoryLab(first,{action:'clear'})
    expect(cleared).toMatchObject({retained:0,garbage:10})
    expect(memoryLab(cleared,{action:'collect'})).toMatchObject({retained:0,garbage:0,cycles:1})
    expect(memoryLab(first,{action:'collect'})).toMatchObject({retained:8,garbage:0})
    const full = memoryLab(labStart,{action:'allocate',count:128,bounded:false})
    expect(memoryLab(full,{action:'allocate',count:10,bounded:false})).toMatchObject({retained:128,requests:128,refused:10})
  })
})

describe('Chapter 5 text and type models', () => {
  it.each([
    ['1010',2,10],['FF',16,255],['102',2,null],['2147483648',10,null],['-2147483648',10,-2147483648],
    ['+7',8,7],[' 4',10,null],['4x',10,null],['0xFF',16,null],['',10,null],['-',10,null],['-0',10,0],
  ])('parses %s in radix %i using Java int limits', (value,radix,expected) => {
    expect(parseJavaInt(value,radix)).toBe(expected)
  })

  it('distinguishes Unicode units, points and bytes', () => {
    expect(unicodeInfo('A😀')).toMatchObject({utf16:3,utf8:5,wellFormed:true})
    expect(unicodeInfo('A😀').points).toHaveLength(2)
    expect(unicodeInfo('é').utf8).toBe(2)
    expect(unicodeInfo('é').utf8).toBe(3)
    expect(unicodeInfo(String.fromCharCode(0xd800))).toMatchObject({wellFormed:false,utf8:null})
  })

  it('reproduces builder growth, reversal and the theoretical concatenation example', () => {
    expect(builderCapacity(16,16)).toBe(16)
    expect(builderCapacity(16,17)).toBe(34)
    expect(builderCapacity(16,40)).toBe(40)
    expect(reverseBuilder('A😀')).toBe('😀A')
    expect(concatCost(10000)).toBe(50005000)
  })

  it('encodes all wildcard operations and models compatible PECS flows', () => {
    expect(listTypes).toHaveLength(4)
    expect(wildcardAllowed).toEqual([
      [true,true,true,true],[false,true,false,true],[false,false,false,false],
      [false,false,true,true],[false,false,false,true],[true,true,true,true],
    ])
    expect(mayCopy('Integer','Number')).toBe(true)
    expect(mayCopy('Double','Object')).toBe(true)
    expect(mayCopy('Number','Integer')).toBe(false)
    expect(mayCopy('String','Number')).toBe(false)
  })

  it('generates the original report and handles input errors independently', () => {
    expect(processScores(scoreInput)).toMatchObject({ average:'83.67',report:'STUDENT REPORT\nAmit: 85\nNeha: 90\nRahul: 76\nAverage: 83.67' })
    expect(processScores(scoreInput).rejected).toHaveLength(2)
    const result = processScores(' समीर , +90\n \n,10\nBad,101\nBad,1,2\nBad,2147483648\nBad,')
    expect(result.accepted).toHaveLength(1)
    expect(result.accepted[0]).toMatchObject({name:'समीर',marks:90})
    expect(result.rejected).toHaveLength(5)
    expect(processScores('Bad,').report).toBe('No valid scores')
    expect(javaStrip(' x ')).toBe(' x ')
  })
})

describe.each([
  [javaChapter04,assessment04,[25,40,12,20,24]],
  [javaChapter05,assessment05,[29,44,20,25,31]],
] as const)('chapter $0.number source inventory', (chapter,assessment,counts) => {
  it('keeps distinct section and assessment IDs and valid grading keys', () => {
    const types = [chapter.sections,assessment.interview,assessment.challenges,assessment.quiz,assessment.assignments]
    expect(types.map(type => type.length)).toEqual(counts)
    for (const type of types) expect(new Set(type.map(item => item.id)).size).toBe(type.length)
    expect(assessment.quiz.every(q => q.correct>=0 && q.correct<q.options.length)).toBe(true)
  })
})
