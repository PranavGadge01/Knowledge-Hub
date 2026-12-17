import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'

const chapter = 'src/content/java/core-java/chapter-03'
const expected = new Map([
  ['reference-assignment', 'Java'],
  ['default-constructor', 'compiler.err.cant.apply.symbol'],
  ['constructor-shadowing', '0'],
  ['constructor-chaining', 'A\nB'],
  ['static-method-hiding', 'A'],
  ['runtime-polymorphism', 'B'],
  ['field-hiding', '10'],
  ['abstract-subclass', 'C'],
  ['final-reference', '99'],
  ['interface-conflict', 'compiler.err.types.incompatible'],
  ['null-casting', 'false'],
  ['constructor-dispatch', '0'],
])

function run(command, args) {
  const result = spawnSync(command, args, { encoding: 'utf8' })
  if (result.error) throw result.error
  return result
}

function execute(directory, className) {
  const result = run('java', ['-Duser.language=en', '-Duser.country=US', '-cp', directory, className])
  assert.equal(result.status, 0, result.stderr)
  return result.stdout.replaceAll('\r\n', '\n').trimEnd()
}

function challengeFixture(id, snippet) {
  if (id === 'interface-conflict') return snippet
  const splitAt = '// Inside main:\n'
  const [first, second] = snippet.split(splitAt)
  const statements = second ?? first
  // Challenge 1 assumes the minimal Student declaration needed for its visible statements.
  const types = second === undefined ? id === 'reference-assignment' ? 'class Student { String name; }' : '' : first
  return [
    types,
    'public class Challenge {',
    '    public static void main(String[] args) {',
    ...statements.split('\n').map(line => '        ' + line),
    '    }',
    '}',
    '',
  ].join('\n')
}

const tmp = resolve('tmp')
mkdirSync(tmp, { recursive: true })
const workspace = mkdtempSync(join(tmp, 'java-oop-assessments-'))
try {
  const version = run('javac', ['-version'])
  assert.equal(version.status, 0, version.stderr)
  console.log(version.stdout.trim())

  const school = join(workspace, 'school')
  mkdirSync(school)
  const schoolCompile = run('javac', ['--release', '17', '-d', school,
    join(chapter, 'examples/school-app/SchoolApp.java'),
    'tests/fixtures/java-oop/SchoolAppChecks.java',
  ])
  assert.equal(schoolCompile.status, 0, schoolCompile.stderr)
  const schoolOutput = execute(school, 'SchoolApp')
  assert.equal(schoolOutput, '101 Amit | 83.67% | A\n102 Neha | 65.00% | F\nStudent')
  console.log(schoolOutput)
  console.log(execute(school, 'SchoolAppChecks'))

  const markdown = readFileSync(join(chapter, 'challenges.mdx'), 'utf8').replaceAll('\r\n', '\n')
  const codeFence = '\x60\x60\x60'
  const cases = [...markdown.matchAll(new RegExp('<h4 id="challenge-([^"]+)">.*</h4>\\n\\n' + codeFence + 'java\\n([\\s\\S]*?)\\n' + codeFence, 'g'))]
  assert.deepEqual(cases.map(([, id]) => id), [...expected.keys()])

  for (const [, id, java] of cases) {
    const directory = join(workspace, id)
    mkdirSync(directory)
    const file = join(directory, 'Challenge.java')
    writeFileSync(file, challengeFixture(id, java))
    const compilation = run('javac', ['--release', '17', '-XDrawDiagnostics', '-d', directory, file])
    const outcome = expected.get(id)
    if (outcome.startsWith('compiler.err.')) {
      assert.equal(compilation.status, 1, id)
      assert.ok(compilation.stderr.includes(outcome), compilation.stderr)
      console.log(id + ' - expected rejection (' + outcome + ')')
    } else {
      assert.equal(compilation.status, 0, compilation.stderr)
      const actual = execute(directory, 'Challenge')
      assert.equal(actual, outcome, id)
      console.log(id + ' - ' + JSON.stringify(actual))
    }
  }
} finally {
  assert.equal(dirname(workspace), tmp)
  rmSync(workspace, { recursive: true })
}
