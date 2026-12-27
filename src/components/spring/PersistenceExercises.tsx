import { useState } from 'react'
import './exercises.css'

export function JoinTableExercise() {
  const [owner, setOwner] = useState(false)
  const [inverse, setInverse] = useState(false)
  const [stored, setStored] = useState(false)
  const [action, setAction] = useState('Edit the collections, then flush to see which link is written.')
  function flush() {
    setStored(owner)
    setAction(owner === stored ? 'No SQL change.' : owner ? 'INSERT (2, 102)' : 'DELETE (2, 102)')
  }
  function reload() {
    setOwner(stored)
    setInverse(stored)
    setAction('Both collections now reflect the stored rows. Unflushed edits were discarded.')
  }
  return <section className="spring-workbench" aria-label="Edit a hospital membership">
    <h4>Give doctor 102 a second department</h4>
    <label><input type="checkbox" checked={owner} onChange={e=>{
      setOwner(e.target.checked)
      setAction('Owner changed. Flush to apply the difference.')
    }}/> Department 2 includes doctor 102 · owner</label>
    <label><input type="checkbox" checked={inverse} onChange={e=>{
      setInverse(e.target.checked)
      setAction('Inverse changed. This edit alone cannot write a row.')
    }}/> Doctor 102 includes department 2 · inverse</label>
    <div className="workbench-tools">
      <button type="button" className="button" onClick={flush}>Flush</button>
      <button type="button" className="button" onClick={reload}>Clear and reload</button>
    </div>
    <div role="status" aria-atomic="true">
      <strong>department_doctor · {stored ? 4 : 3} rows</strong>
      <div className="workbench-values">
        <code>(1, 101)</code><code>(1, 102)</code><code>(2, 101)</code>
        {stored && <code data-active="true">(2, 102)</code>}
      </div>
      {action} {owner !== inverse && 'The two Java collections disagree.'}
    </div>
  </section>
}

const catalog = [
  [4,'Web'], [2,'Spring'], [5,'MVC'], [3,'JPA'], [1,'Spring'],
] as const
const sorted = [...catalog].sort(([id,a],[other,b])=>a.localeCompare(b,'en') || id-other)

export function PageExercise() {
  const [page, setPage] = useState(0)
  const [size, setSize] = useState(2)
  const offset = page * size
  const limit = Math.min(offset + size, sorted.length)
  return <section className="spring-workbench" aria-label="Page through five courses">
    <h4>Find both Spring courses</h4>
    <div className="workbench-tools">
      <label>Page size
        <select value={size} onChange={e=>{setSize(Number(e.target.value)); setPage(0)}}>
          {[1,2,3].map(n=><option key={n}>{n}</option>)}
        </select>
      </label>
      <button type="button" className="button" disabled={!page} onClick={()=>setPage(page-1)}>Previous page</button>
      <button type="button" className="button" disabled={limit>=sorted.length} onClick={()=>setPage(page+1)}>Next page</button>
    </div>
    <div role="status" aria-atomic="true">
      <strong>Page {page} · offset {offset} · sorted by name, then ID</strong>
      <div className="workbench-values">
        {sorted.map(([id,name],i)=><code data-active={i>=offset && i<limit} key={id}>{name} #{id}</code>)}
      </div>
      Returned {sorted.slice(offset,limit).map(([id,name])=>name+' #'+id).join(', ')} · {limit-offset} of {sorted.length} rows
    </div>
  </section>
}

type Account = 'Guest' | 'Reader' | 'Editor'
function checkAccess(account: Account, write: boolean, token: boolean) {
  if (write && !token) return '403 · CSRF check failed before the controller.'
  if (account === 'Guest') return '401 · The API needs credentials.'
  if (write && account === 'Reader') return '403 · Reader lacks the editor role.'
  return write ? '201 · A valid new course was created.' : '200 · The catalogue is visible.'
}

export function PermissionExercise() {
  const [account, setAccount] = useState<Account>('Reader')
  const [write, setWrite] = useState(true)
  const [token, setToken] = useState(true)
  const decision = checkAccess(account,write,token)
  return <section className="spring-workbench" aria-label="Test the course access rules">
    <h4>Predict the response for /courses</h4>
    <div className="workbench-tools">
      <label>Account
        <select value={account} onChange={e=>setAccount(e.target.value as Account)}>
          <option>Guest</option><option>Reader</option><option>Editor</option>
        </select>
      </label>
      <label>Method
        <select value={write?'POST':'GET'} onChange={e=>setWrite(e.target.value==='POST')}>
          <option>GET</option><option>POST</option>
        </select>
      </label>
    </div>
    <label><input type="checkbox" checked={write && token} disabled={!write}
      onChange={e=>setToken(e.target.checked)} /> Send matching CSRF token</label>
    <div role="status" aria-atomic="true">
      <strong key={decision}>{decision}</strong>
      {write ? 'Assume valid JSON with an unused ID.' : 'GET requires no CSRF token for this endpoint.'}
    </div>
  </section>
}
