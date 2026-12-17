import { describe, expect, it } from 'vitest'
import { entityAction as act, initialEntity, flushAssociation, initialFetching, readCollection, type EntityAction, type EntityModel } from '../src/components/interactive/java-advanced/hibernate-model'
const run=(...actions:EntityAction[])=>actions.reduce<EntityModel>(act,initialEntity())
describe('Hibernate conceptual transaction model',()=>{
  it('keeps new objects outside the context and database',()=>{const s=run('create');expect(s.state).toBe('transient');expect(s.managed).toBeNull();expect(s.committed).toBeNull();expect(s.sql).toEqual([])})
  it('queues assigned-id insert without claiming commit',()=>{const s=run('create','begin','persist');expect(s.pending).toEqual(['INSERT Student#101']);expect(s.committed).toBeNull();expect(s.sql).toEqual([])})
  it('flushes SQL separately from committing rows',()=>{const s=run('create','begin','persist','flush');expect(s.sql).toHaveLength(1);expect(s.working).toBe('Pranav');expect(s.committed).toBeNull();expect(s.active).toBe(true)})
  it('rolls back flushed data without rewinding Java fields',()=>{const s=run('create','begin','persist','modify','flush','rollback');expect(s.committed).toBeNull();expect(s.working).toBeNull();expect(s.object).toBe('Updated');expect(s.managed).toBeNull()})
  it('commits and then identity-finds without extra SQL',()=>{const s=run('create','begin','persist','commit','find','find');expect(s.committed).toBe('Pranav');expect(s.sql).toHaveLength(1)})
  it('dirty-checks managed changes at flush',()=>{const s=run('create','begin','persist','commit','begin','modify','flush');expect(s.sql.at(-1)).toMatch(/^UPDATE/);expect(s.committed).toBe('Pranav');expect(s.working).toBe('Updated')})
  it('does not track detached field edits',()=>{const s=run('create','begin','persist','commit','detach','modify','begin','commit');expect(s.committed).toBe('Pranav');expect(s.object).toBe('Updated')})
  it('copies merge state and keeps later A edits separate from B',()=>{const s=run('create','begin','persist','commit','detach','modify','begin','merge','modify','commit');expect(s.merged).toBe(true);expect(s.object).toBe('Pranav');expect(s.managed).toBe('Updated');expect(s.committed).toBe('Updated')})
  it('requires an active transaction for mutation',()=>{const s=run('create','persist');expect(s.state).toBe('transient');expect(s.message).toMatch(/Begin a transaction/)})
  it('removes only on successful transaction completion',()=>{const s=run('create','begin','persist','commit','begin','remove','flush');expect(s.working).toBeNull();expect(s.committed).toBe('Pranav');expect(act(s,'commit').committed).toBeNull();expect(act(s,'rollback').committed).toBe('Pranav')})
  it('does not pretend opening an already-open session replaced its context',()=>{const s=run('create','begin','persist','commit');const next=act(s,'open');expect(next.managed).toBe('Pranav');expect(next.message).toMatch(/already open/);expect(next.sql).toEqual(s.sql)})
  it('does not display a managed merge copy after rollback or close',()=>{const s=run('create','begin','persist','commit','detach','modify','begin','merge');expect(s.merged).toBe(true);for(const action of ['rollback','close'] as const){const ended=act(s,action);expect(ended.merged).toBe(false);expect(ended.managed).toBeNull();expect(ended.state).toBe('detached')}})
  it('opens a closed session with an empty context and retains detached object values',()=>{const s=run('create','begin','persist','commit','close','open');expect(s.open).toBe(true);expect(s.managed).toBeNull();expect(s.state).toBe('detached');expect(s.object).toBe('Pranav')})
})

describe('Hibernate relationship ownership model',()=>{
  it('keeps existing database links on inverse-only and no-op flushes',()=>{for(const inverse of [true,false]){const s=flushAssociation('one-to-many',true,false,inverse);expect(s.linked).toBe(true);expect(s.sql).toBe('No association SQL.')}})
  it('does not create a database link from an inverse-only change',()=>{expect(flushAssociation('many-to-many',false,false,true).linked).toBe(false)})
  it('uses the proper foreign key or join table for each association',()=>{expect(flushAssociation('one-to-one',false,true,true).sql).toContain('profile_id=7');expect(flushAssociation('many-to-one',false,true,true).sql).toContain('department_id=7');expect(flushAssociation('many-to-many',false,true,true).sql).toContain('enrollments(student_id,course_id)')})
  it('does not insert an already-stored join-table pair again',()=>{expect(flushAssociation('many-to-many',true,true,true).sql).not.toMatch(/^INSERT/)})
})

describe('Hibernate fetch initialization boundaries',()=>{
  it('counts eager secondary loads for every freshly selected department count',()=>{for(const count of [3,10]){const s=initialFetching(count,'eager secondary selects');expect(s.queries).toBe(1+count);expect(s.initialized).toBe(count);expect(s.accessed).toBe(0)}})
  it('reads eagerly initialized or join-fetched collections after session close',()=>{for(const strategy of ['eager secondary selects','fetch join'] as const){const s={...initialFetching(3,strategy),open:false};const next=readCollection(s);expect(next.accessed).toBe(1);expect(next.queries).toBe(s.queries);expect(next.message).not.toMatch(/Exception/)}})
  it('rejects only uninitialized collection access on the closed original session',()=>{let s=readCollection(initialFetching(5,'batch of 4'));expect(s.initialized).toBe(4);s={...s,open:false};for(let i=0;i<3;i++)s=readCollection(s);expect(s.accessed).toBe(4);const failure=readCollection(s);expect(failure.accessed).toBe(4);expect(failure.queries).toBe(2);expect(failure.message).toContain('LazyInitializationException')})
  it('loads fresh objects in a new session without reattaching old collections',()=>{const old={...initialFetching(2),open:false};expect(readCollection(old).message).toContain('LazyInitializationException');const fresh=initialFetching(old.count,old.strategy);expect(readCollection(fresh).accessed).toBe(1);expect(old.open).toBe(false)})
  it('counts one primary plus bounded batches and stops after all collections',()=>{let s=initialFetching(10,'batch of 4');for(let i=0;i<10;i++)s=readCollection(s);expect(s.queries).toBe(4);expect(s.initialized).toBe(10);const finished=readCollection({...s,open:false});expect(finished.queries).toBe(4);expect(finished.message).toMatch(/already been read/)})
})
