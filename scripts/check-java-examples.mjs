import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdtemp, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'

const lessons = path.resolve('src/content/java')
const normalize = text => text.replaceAll('\r\n', '\n')
const fence = /^(~{3,}|`{3,})java ([^\n]*)\n([\s\S]*?)^\1[ \t]*$/gm
const output = /^\s*(~{3,}|`{3,})text[ \t]*\n([\s\S]*?)\n\1(?:\n|$)/
let verified = 0
for (const entry of await readdir(lessons, { recursive: true, withFileTypes: true })) {
  if (!entry.isFile() || !entry.name.endsWith('.mdx')) continue
  const file = path.join(entry.parentPath, entry.name)
  const article = normalize(await readFile(file, 'utf8'))
  for (const match of article.matchAll(fence)) {
    const [, , meta, body] = match
    if (!meta.split(/\s+/).includes('verify')) continue
    const label = path.relative(lessons, file)
    const filename = /(?:^|\s)filename=([A-Za-z_$][\w$]*\.java)(?=\s|$)/.exec(meta)?.[1]
    assert.ok(filename, label + ' needs a simple Java filename')
    const expected = output.exec(article.slice(match.index + match[0].length))
    assert.ok(expected, label + ' needs an immediately following text fence with the expected stdout')
    const scratch = await mkdtemp(path.join(path.resolve(tmpdir()), 'javerium-example-'))
    const options = { cwd: scratch, encoding: 'utf8', timeout: 20000, windowsHide: true }
    try {
      await writeFile(path.join(scratch, filename), body, 'utf8')
      execFileSync('javac', ['--release', '17', filename], options)
      const stdout = execFileSync('java', ['-cp', '.', filename.slice(0, -5)], options)
      assert.equal(normalize(stdout).replace(/\n$/, ''), expected[2], label)
      verified += 1
      console.log('Verified ' + label + ' · ' + filename)
    } finally {
      assert.equal(path.dirname(scratch), path.resolve(tmpdir()))
      await rm(scratch, { recursive: true, force: true })
    }
  }
}

assert.ok(verified, 'No Java examples marked verify')
console.log('Compiled and checked stdout for ' + verified + ' Java 17 examples.')
