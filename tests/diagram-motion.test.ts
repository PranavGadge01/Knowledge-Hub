import { renderToStaticMarkup } from 'react-dom/server'
import { experiments } from '../src/components/content/experiments/Experiment'
import { playback } from '../src/components/content/experiments/Playback'
import { expect, test } from 'vitest'
import ts from 'typescript'
import { figureLessons } from '../src/components/content/figure-lessons'
import { pathStates, sourceCases } from '../src/components/content/source-examples'

test('each source figure has a matching teaching model',()=>{
  expect(Object.keys(figureLessons)).toHaveLength(68)
  for(const [id,[title,kind,labels]] of Object.entries(figureLessons)){
    if(kind==='path') {
      expect(pathStates[id],title).toHaveLength(labels.length)
      expect(pathStates[id].every(s=>s.trim()),title).toBe(true)
    } else if(kind==='chart'||id==='43'||id==='178') {
      // Interactive charts, compaction and substring use numeric controls.
      continue
    } else {
      const items=sourceCases[id]
      expect(items?.length,title).toBeGreaterThan(1)
      expect(new Set(items.map(([name])=>name)).size,title).toBe(items.length)
      if(kind!=='tool') expect(items,title).toHaveLength(id==='20'?4:labels.length)
    }
  }
})

test('every authored trace pairs each label with a sample and an explanation',()=>{
  const lessons=import.meta.glob('../src/content/java/**/*.mdx',{query:'?raw',eager:true,import:'default'})
  const visited=new Set<string>()
  let count=0
  for(const [file,text] of Object.entries(lessons)){
    for(const [flow] of String(text).matchAll(/<Flow\s+[\s\S]*?\/>/g)){
      const source=ts.createSourceFile('flow.tsx',flow,ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX)
      const statement=source.statements[0]
      if(!ts.isExpressionStatement(statement)||!ts.isJsxSelfClosingElement(statement.expression)) throw Error(file)
      const id=flow.match(/experiment="([^"]+)"/)?.[1]
      if(!id) throw Error('Missing experiment in '+file)
      expect(visited.has(id),file).toBe(false)
      visited.add(id)
      const sizes=new Map<string,number>()
      for(const attribute of statement.expression.attributes.properties){
        if(!ts.isJsxAttribute(attribute)) continue
        if(attribute.name.getText()==='experiment') continue
        const init=attribute.initializer
        const values=init && ts.isJsxExpression(init) && init.expression
        if(!values||!ts.isArrayLiteralExpression(values)) throw Error(file)
        expect(values.elements.every(el=>ts.isStringLiteralLike(el)&&el.text.trim()),file).toBe(true)
        sizes.set(attribute.name.getText(),values.elements.length)
      }
      expect(sizes.get('steps'),file).toBeGreaterThan(1)
      expect(sizes.get('states'),file).toBe(sizes.get('steps'))
      expect(sizes.get('samples'),file).toBe(sizes.get('steps'))
      const render=playback[id]
      const frames=Array.from({length:sizes.get('steps')!},(_,i)=>renderToStaticMarkup(render(i)))
      expect(frames.every(f=>!!f&&!/undefined|NaN/.test(f)),file+' '+id).toBe(true)
      expect(new Set(frames).size,id).toBe(frames.length)
      count++
    }
  }
  expect(count).toBeGreaterThanOrEqual(87)
})


test('each concept has a working experiment and a matching playback scene',()=>{
  expect(Object.keys(experiments).sort()).toEqual(Object.keys(playback).sort())
  expect(Object.keys(experiments).length).toBeGreaterThanOrEqual(127)
  for(const [id,[,input,draw]] of Object.entries(experiments)){
    const values='min' in input?[input.min,input.start,input.max]:input.map((_,i)=>i)
    const frames=values.map(i=>renderToStaticMarkup(draw(i,-1)))
    expect(new Set(frames).size,id).toBeGreaterThan(1)
    expect(frames.every(f=>f.includes('ex-verdict')&&!/undefined|NaN/.test(f)),id).toBe(true)
  }
})
