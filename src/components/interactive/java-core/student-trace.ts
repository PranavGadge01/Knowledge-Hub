type Id = 'A' | 'B'
type Local = Id | 'null' | 'unassigned' | undefined
type Frame = { name: string; receiver: Id }

// A source-level trace. Snapshots are immutable so stepping backwards also
// restores intermediate constructor state and the set of possible GC paths.
export function studentTrace(separate: boolean) {
  const b: Id = separate ? 'B' : 'A'
  const result = separate ? '70 2' : '75 1'
  const state = {
    a: undefined as Local, b: undefined as Local, saved: 'null' as Id | 'null',
    count: 0, A: undefined as number | undefined, B: undefined as number | undefined,
    frame: undefined as Frame | undefined, output: '', collected: false,
  }
  function record(line: number, note: string, update: Partial<typeof state> = {}) {
    Object.assign(state, update)
    const objects = (['A','B'] as const).flatMap(id => {
      if (state[id] === undefined || state.collected) return []
      const paths = [state.a === id && 'a', state.b === id && 'b', state.saved === id && 'saved',
        state.frame?.receiver === id && 'this'].filter(Boolean)
      return [{ id, marks: state[id], path: paths.join(' + ') || 'eligible' }]
    })
    return { ...state, line, note, objects }
  }
  function construct(id: Id, line: number) {
    return [
      record(line, 'Allocate ' + id + ' with the default int value 0. The constructor receives this → ' + id + '.', {
        [id]: 0, frame: { name: 'Student(70)', receiver: id },
      }),
      record(6, 'Write the parameter value into the marks field of ' + id + '.', { [id]: 70 }),
      record(7, 'Increment the shared field once for this construction.', { count: state.count + 1 }),
      record(line, 'The constructor returns. Store the new reference in ' + (id === 'A' ? 'a' : 'b') + '.',
        { frame: undefined, [id === 'A' ? 'a' : 'b']: id }),
    ]
  }
  return [
    record(10, 'Student is initialized. Enter main with one class mirror and no Student instances.'),
    record(11, 'Declare a local. Reading a before assigning it would fail compilation.', { a:'unassigned' }),
    ...construct('A', 12),
    ...(separate ? construct('B', 13) : [record(13, 'Copy the reference into b. Both locals now lead to A.', { b })]),
    record(14, 'Enter bonus. Its receiver comes from b, so this points to ' + b + '.', { frame:{ name:'bonus()', receiver:b } }),
    record(9, 'Add 5 to ' + b + '.marks. ' + (separate ? 'A keeps its own 70.' : 'Reading through a also sees 75.'), { [b]:75 }),
    record(14, 'Return to main. The bonus frame disappears. The changed field survives.', { frame: undefined }),
    record(15, 'Print a.marks and the shared count. ' + (separate ? 'Two constructors ran.' : 'Copying b never called a constructor.'), { output: result }),
    record(16, 'The live class now holds another path to ' + b + ' through saved.', { saved: b }),
    record(17, 'Clear b. The saved field still reaches ' + b + '.', { b:'null' }),
    record(18, separate ? 'A has lost its last path. B survives via saved.' : 'Both locals are null. The class still reaches A.', { a:'null' }),
    record(19, 'Clear saved. No path to a Student remains in this model. Reclamation may happen later.', { saved:'null' }),
    record(20, 'One possible collection after main returns. The class stays loaded in this illustration. Collection is never promised here.', { collected:true }),
  ]
}
