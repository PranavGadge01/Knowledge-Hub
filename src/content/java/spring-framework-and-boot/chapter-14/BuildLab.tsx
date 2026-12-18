import { useState } from 'react'
import { Check, Minus, X } from 'lucide-react'
import './garage.css'

type Artifact = { id: string; children?: Artifact[] }

// Selected paths as reported by dependency:tree in the downloadable project.
const dependencies: Artifact[] = [
  { id: 'org.springframework:spring-context:jar:7.0.12:compile', children: [
    { id: 'org.springframework:spring-aop:jar:7.0.12:compile' },
    { id: 'org.springframework:spring-beans:jar:7.0.12:compile' },
    { id: 'org.springframework:spring-core:jar:7.0.12:compile', children: [
      { id: 'commons-logging:commons-logging:jar:1.3.5:compile' },
      { id: 'org.jspecify:jspecify:jar:1.0.1:compile' },
    ] },
    { id: 'org.springframework:spring-expression:jar:7.0.12:compile' },
    { id: 'io.micrometer:micrometer-observation:jar:1.16.10:compile', children: [
      { id: 'io.micrometer:micrometer-commons:jar:1.16.10:compile' },
    ] },
  ] },
  { id: 'org.junit.jupiter:junit-jupiter:jar:5.13.4:test', children: [
    { id: 'org.junit.jupiter:junit-jupiter-api:jar:5.13.4:test', children: [
      { id: 'org.opentest4j:opentest4j:jar:1.3.0:test' },
      { id: 'org.junit.platform:junit-platform-commons:jar:1.13.4:test' },
      { id: 'org.apiguardian:apiguardian-api:jar:1.1.2:test' },
    ] },
    { id: 'org.junit.jupiter:junit-jupiter-params:jar:5.13.4:test' },
    { id: 'org.junit.jupiter:junit-jupiter-engine:jar:5.13.4:test', children: [
      { id: 'org.junit.platform:junit-platform-engine:jar:1.13.4:test' },
    ] },
  ] },
]

function Branch({ node, path }: { node: Artifact; path: string[] }) {
  const [, name, , version, scope] = node.id.split(':')
  const here = [...path, name]
  return <li><details className="garage-node">
    <summary>{name} <small>{version} · {scope}</small></summary>
    <code>{node.id}</code>
    <p>{path.length === 1 ? scope === 'test' ? 'Garage declares JUnit for CarTest.' : 'Garage declares Spring for LibraryProbe.'
      : 'Transitive via the published dependencies of ' + path.at(-1) + '.'} {scope === 'test'
        ? 'Available to tests only in this project.' : 'Available to main compilation, tests and the Maven runtime classpath.'}</p>
    <p>{here.join(' → ')}</p>
    {node.children && <ul>{node.children.map(item => <Branch key={item.id} node={item} path={here}/>)}</ul>}
  </details></li>
}

export function DependencyTree() {
  return <div className="sim garage-lab">
    <h4>Read a dependency tree</h4>
    <p>com.knowledgehub:garage:jar:1.0.0 · Expand either direct dependency to follow a selected path. These are artifacts. No application code runs here.</p>
    <ul className="garage-tree">{dependencies.map(node => <Branch key={node.id} node={node} path={['garage']}/>)}</ul>
  </div>
}

const commands = ['compile', 'test', 'package', 'verify', 'clean package', 'dependency:tree']
const phases = ['validate', 'compile', 'test', 'package', 'verify', 'install', 'deploy']
const work = [
  ['validate', 'No extra goal configured here.'],
  ['process-resources', 'resources:resources looks for main resources. Garage has none.'],
  ['compile', 'compiler:compile writes six application classes to target/classes.'],
  ['process-test-resources', 'resources:testResources checks for test resources.'],
  ['test-compile', 'compiler:testCompile writes the test classes to target/test-classes.'],
  ['test', 'surefire:test runs CarTest and writes target/surefire-reports.'],
  ['package', 'jar:jar writes target/garage-1.0.0.jar.'],
  ['verify', 'No additional verification goal is bound in Garage.'],
]

export function BuildLab() {
  const [command, setCommand] = useState('clean package')
  const [failure, setFailure] = useState(false)
  const clean = command === 'clean package'
  const goal = command === 'dependency:tree'
  const last = clean ? 'package' : command
  const canFail = phases.indexOf(last) >= 2
  const failed = failure && canFail
  const stop = failed ? 'test' : last
  const trace = goal ? [['dependency:tree', 'Read the project and report its dependencies.']] :
    [...(clean ? [['clean', 'clean:clean removes target, including any copied JARs.']] : []),
      ...work.slice(0, work.findIndex(([phase]) => phase === stop) + 1)]
  const evidence = goal ? 'Tree printed. No classes, tests or new JAR.' :
    failed ? 'Test failed. Surefire reports one failure in two tests. Packaging cannot follow.' :
    stop === 'compile' ? 'target/classes created. No test run or new JAR.' :
    stop === 'test' ? 'Two tests passed. See target/surefire-reports. No new JAR.' :
    'Two tests passed. Created target/garage-1.0.0.jar. No local install or remote deployment.'
  return <div className="sim garage-lab">
    <h4>Predict the build</h4>
    <p>Teaching simulation · Start from a fresh checkout for each command. No Maven process runs in this page.</p>
    <div className="sim-controls" role="group" aria-label="Maven command">
      {commands.map(c => <button key={c} className={'button' + (c === command ? ' selected' : '')}
        type="button" aria-pressed={c === command} onClick={() => { setCommand(c); setFailure(false) }}>{c}</button>)}
    </div>
    <div className="garage-toolbar">
      <label className="inline-check"><input type="checkbox" disabled={!canFail} checked={failed}
        onChange={e => setFailure(e.target.checked)}/> Make CarTest fail</label>
      <button type="button" className="button" onClick={() => { setCommand('clean package'); setFailure(false) }}>Reset</button>
    </div>
    <div aria-live="polite">
      <p>mvn {command} · {goal ? 'Direct goal' : 'Through ' + stop} · Selected phases only</p>
      <div className="garage-track"><strong>Clean</strong><span className={clean ? 'ran' : ''}>{clean ? <Check/> : <Minus/>}clean</span></div>
      <div className="garage-track"><strong>Default</strong>{phases.map((phase, index) => {
        const fail = failed && phase === 'test'
        const ran = index <= phases.indexOf(stop)
        return <span key={phase} className={fail ? 'garage-error' : ran ? 'ran' : ''}>
          {fail ? <X/> : ran ? <Check/> : <Minus/>}{phase}
          <span className="sr-only">{fail ? ' failed' : ran ? ' reached' : ' skipped'}</span>
        </span>
      })}</div>
      <div className="garage-track"><strong>Site</strong><span><Minus/>site</span></div>
      <div className={'sim-stage ' + (failed ? 'fail' : 'pass')}><strong>{evidence}</strong></div>
    </div>
    <details className="technical-details"><summary>Trace goals in order · intermediate phases without work omitted</summary>
      <ol>{trace.map(([phase, detail]) => <li key={phase}><b>{phase}</b> — {detail}
        {failed && phase === 'test' && ' The first failing goal stops this build.'}</li>)}</ol>
    </details>
  </div>
}
