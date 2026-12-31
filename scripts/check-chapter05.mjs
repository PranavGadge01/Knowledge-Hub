// Run from the repo root with a JDK on PATH. Each edit is a separate
// compilation, so a failed edit can never execute a previous class file.
import { spawnSync } from 'node:child_process'
import { mkdtemp, readFile, readdir, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import assert from 'node:assert/strict'

const base = 'src/content/java/core-java/chapter-05/'
const cases = JSON.parse(await readFile(base + 'experiments.json', 'utf8'))
assert.equal(cases.length, 29)
const execute = (cwd, command, ...args) => {
  const result = spawnSync(command, args, { cwd, encoding:'utf8', timeout:20000, windowsHide:true })
  if (result.error) throw result.error
  assert.equal(result.signal, null)
  return result
}

async function check(source, expected, label, bridge) {
  const dir = await mkdtemp(path.join(tmpdir(),'javerium-grades-'))
  try {
    await writeFile(path.join(dir,'Grades.java'),source)
    const compile = execute(dir,'javac','-J-Duser.language=en','-Xlint:unchecked','--release','17','-encoding','UTF-8','-cp','.','Grades.java')
    if (expected === 'Compilation error') {
      assert.equal(compile.status,1, label+': expected compiler rejection')
      assert.match(compile.stderr,/Grades\.java:\d+: error:/)
      console.log(label,compile.stderr.split(/\r?\n/)[0])
      return
    }
    assert.equal(compile.status,0,label+' '+compile.stderr)
    if (bridge) {
      const disassembly = execute(dir,'javap','-classpath','.','-v','Grades$Names')
      assert.match(disassembly.stdout,/ACC_BRIDGE/)
      assert.match(disassembly.stdout,/checkcast.*java\/lang\/String/)
    }
    const run = execute(dir,'java','-Dfile.encoding=UTF-8','-cp','.','Grades')
    if (expected.endsWith('Exception')) {
      assert.equal(run.status,1,label)
      assert.ok(run.stderr.includes('java.lang.'+expected),label+' '+run.stderr)
    } else {
      assert.equal(run.status,0,label+' '+run.stderr)
      assert.equal(run.stdout.replaceAll('\r\n','\n').replace(/\n$/,''),expected,label)
    }
    console.log(label,JSON.stringify(expected))
  } finally {
    assert.equal(path.dirname(dir), path.resolve(tmpdir()))
    await rm(dir,{recursive:true,force:true})
  }
}
for (const [index, example] of cases.entries()) {
  for (const variant of example.variants) {
    const code = example.code.replace('~', () => variant.line)
    const lines = code.split('\n')
    assert.equal(lines[example.edit - 1].trim(),variant.line)
    assert.ok(variant.steps.every(step => lines[step.at-1]?.trim()))
    await check(code,variant.out,'5.'+(index+1)+' · '+variant.label,index===24)
  }
}
const assessment = await readFile(base+'assessment.ts','utf8')
const data = assessment.split('export const challenges: OutputChallenge[] = ')[1].split(/\r?\n\]/)[0]+']'
const challenges = JSON.parse(data)
assert.equal(challenges.length,20)
for(const question of challenges) {
  const {code,output,id} = question
  const body = /^(void |class )/.test(code) ? code : 'public static void main(String[] args) {\n'+code+'\n}'
  const source = 'import java.util.*;\npublic class Grades {\n'+body+'\n}'
  await check(source,output,id)
}
console.log('Verified '+cases.length*2+' Java edits and '+challenges.length+' prediction challenges.')

// Compare every downloadable source with the listing and its adjacent output.
const lessons = await Promise.all(cases.map((_,i)=>readFile(base+'sections/5-'+(i+1)+'.mdx','utf8')))
const files = (await readdir(base+'examples',{recursive:true})).filter(file=>file.endsWith('.java'))
assert.equal(files.length,22)
for (const file of files) {
  const name = path.basename(file,'.java')
  const source = await readFile(base+'examples/'+file,'utf8')
  const marker = '~~~java filename='+name+'.java'
  const lesson = lessons.find(text=>text.includes(marker))
  assert.ok(lesson,name)
  const [, listing, tail] = lesson.split(marker)[1].match(/^[^\n]*\n([\s\S]+?)\r?\n~~~([\s\S]*)$/)
  const normalize = text => text.replace(/\r\n/g,'\n').trim()
  assert.equal(normalize(source),normalize(listing),name+' listing differs from its download')
  const dir = await mkdtemp(path.join(tmpdir(),'javerium-download-'))
  try {
    const build = execute(dir,'javac','--release','17','-Xlint:all','-encoding','UTF-8','-cp','.','-d','.',path.resolve(base+'examples/'+file))
    assert.equal(build.status,0,build.stderr)
    if (name==='ScoreApp') assert.equal(build.stderr,'')
    if (name==='ConcatDemo') {
      const bytecode = execute(dir,'javap','-cp','.','-c',name)
      assert.match(bytecode.stdout,/invokedynamic.*makeConcatWithConstants/)
    } else {
      const run = execute(dir,'java','-Dfile.encoding=UTF-8','-Dstdout.encoding=UTF-8','-cp','.',name)
      if (name==='PollutionDemo') {
        assert.equal(run.status,1)
        assert.match(run.stderr,/java\.lang\.ClassCastException/)
      } else {
        assert.equal(run.status,0,run.stderr)
        const output = tail.match(/~~~text\r?\n([\s\S]+?)\r?\n~~~/)
        assert.ok(output,name+' needs an expected output')
        assert.equal(normalize(run.stdout),normalize(output[1]),name)
      }
    }
    console.log('Verified',name)
  } finally {
    assert.equal(path.dirname(dir),path.resolve(tmpdir()))
    await rm(dir,{recursive:true,force:true})
  }
}
