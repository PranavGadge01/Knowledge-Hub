import { expect, test } from 'vitest'
import { models, systems } from './distributed-fixtures'
import { lessonGoals } from '../src/content/java/lesson-goals'
import type { Assessment } from '../src/content/types'

const files=import.meta.glob<Assessment>(
  '../src/content/java/microservices-and-distributed-systems/chapter-*/assessment.ts',{eager:true})

test('every distributed systems topic has its own experiment and assessment',()=>{
  expect(systems.map(c=>c.number)).toEqual([27,28,29,30,31,32,33])
  expect(new Set(models.flat().map(m=>m.question)).size).toBe(38)
  const ids=new Set<string>()
  for(const [i,c] of systems.entries()){
    expect(models[i]).toHaveLength(c.sections.length)
    const {quiz,assignments,interview}=files['../src/content/java/'+c.volumeId+'/chapter-'+c.number+'/assessment.ts']
    expect(quiz.map(q=>q.sectionAnchor)).toEqual(c.sections.map(s=>s.anchor))
    expect(interview).toHaveLength(3)
    expect(assignments.length).toBeGreaterThan(0)
    for(const item of [...quiz,...interview,...assignments]){
      expect(ids.has(item.id)).toBe(false)
      ids.add(item.id)
    }
    for(const q of quiz){
      expect(new Set(q.options).size).toBeGreaterThanOrEqual(3)
      expect(q.options[q.correct]).toBeTruthy()
      expect(q.explanation.length).toBeGreaterThan(20)
    }
    for(const s of c.sections){
      expect(lessonGoals[s.number]).toBeTruthy()
      expect(s.sources?.map(ref=>ref.file)).toEqual(['cwd syllabus(1).pdf','ChatGPT-Structure Java Notes Plan-20261202-1732.pdf'])
    }
  }
})

for (const m of models.flat()) test(m.question,()=>{
  const o=m.options
  const values=Array.isArray(o)?o.map((_,i)=>i):Array.from({length:(o.max-o.min)/o.step+1},(_,i)=>o.min+i*o.step)
  expect(values).toContain(m.start)
  const runs=values.map(v=>m.stages.map((_,t)=>{
    const result=m.run(v,t)
    expect(result.detail.length).toBeGreaterThan(20)
    expect(result.value).toBeTruthy()
    expect(result.diagrams.length).toBeGreaterThanOrEqual(2)
    expect(JSON.stringify(result)).not.toMatch(/undefined|NaN|Infinity|null/)
    for(const d of result.diagrams){
      if(d.kind==='scale') for(const [,from,to] of d.bars){
        expect(from).toBeGreaterThanOrEqual(0)
        expect(to).toBeGreaterThanOrEqual(from)
        expect(to).toBeLessThanOrEqual(d.max)
      }
      if(d.kind==='path') expect(d.nodes[d.focus]).toBeTruthy()
      if(d.kind==='routes') for(const to of d.packets) expect(d.targets[to]).toBeTruthy()
      if(d.kind==='exchange') for(const [a,b] of d.messages){
        expect(d.actors[a]).toBeTruthy()
        expect(d.actors[b]).toBeTruthy()
        expect(a).not.toBe(b)
      }
      if(d.kind==='gauge') expect(d.fraction>=0 && d.fraction<=1).toBe(true)
      if(d.kind==='ledger') expect(new Set(d.rows.map(([name])=>name)).size).toBe(d.rows.length)
    }
    return result
  }))
  expect(new Set(runs.map(r=>JSON.stringify(r))).size).toBe(values.length)
  expect(new Set(runs[0].map(r=>JSON.stringify(r))).size).toBeGreaterThan(1)
})

test('deadline, recovery, parallelism, retry and authorization boundaries',()=>{
  const [,calls,,config,signals,events,security]=models
  expect(calls[4].run(550,2).value).toBe('Caller timed out')
  expect(calls[4].run(600,2).value).toBe('201 reached the caller')
  expect(config[2].stages.map((_,i)=>config[2].run(1,i).value)).toEqual(['Closed','Open','Half-open','Open'])
  expect(config[2].run(0,3).value).toBe('Closed')
  expect(config[2].run(2,1).value).toBe('Closed')
  expect(signals[3].run(180,0).value).toContain('320 ms')
  expect(signals[3].run(180,2).value).toContain('200 ms')
  const [processed,committed]=[1,2].map(t=>events[2].run(4,t).diagrams.at(-1))
  expect(processed).toMatchObject({kind:'ledger',rows:[
    ['Processed','3'],['Position after poll','1'],['Committed next per partition','0'],['Total lag','12']
  ]})
  expect(committed).toMatchObject({kind:'ledger',rows:[
    ['Processed','3'],['Position after poll','1'],['Committed next per partition','1'],['Total lag','9']
  ]})
  expect(events[5].run(2,2).value).toBe('Cancellation pending')
  expect(events[5].run(2,3).value).toBe('Cancelled')
  expect(events[6].run(2,3).value).toBe('Two deliveries · one effect')
  expect(security[1].run(4,3).value).toContain('401')
  expect(security[2].run(3,3).value).toContain('403')
})
