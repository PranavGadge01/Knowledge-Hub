import { useState } from 'react'
import { Braces, ChevronLeft, ChevronRight } from 'lucide-react'

const tokens = [
  ['Student', 'Reference type', 'The compiler checks which operations are available through this type. Declaring a type allocates no Student.'],
  ['a', 'Reference variable', 'This local variable can hold a reference to a Student or null. You must assign a value before reading it.'],
  ['=', 'Assignment', 'The right side must finish normally before its reference is stored in a. If construction throws, this assignment never happens.'],
  ['new', 'Object creation', 'Java allocates a distinct instance and gives its fields their default values before running the constructor.'],
  ['Student()', 'Constructor invocation', 'The empty argument list selects a no-argument constructor. After construction succeeds, the new expression yields a reference.'],
]

export function CreationStatement() {
  const [index,select] = useState(3)
  const [,title,explanation] = tokens[index]
  // The order of evaluation differs from the left-to-right token order.
  const assigned = index===2
  const allocated = index>=2
  return <figure className="diagram statement" aria-label="Explore the parts of an object creation statement">
    <div className="micro"><Braces size={16}/> Select a token</div>
    <div className="statement-line" role="group" aria-label="Student a = new Student();">
      {tokens.map(([token,label],i)=><button key={token} aria-label={token+' · '+label}
        type="button" aria-pressed={i===index} onClick={()=>select(i)}>{token}</button>)};
    </div>
    <div className="token-controls">
      <strong>{title}</strong>
      <button type="button" className="icon-button" aria-label="Previous token" disabled={!index} onClick={()=>select(index-1)}><ChevronLeft size={16}/></button>
      <span>{index+1} / {tokens.length}</span>
      <button type="button" className="icon-button" aria-label="Next token" disabled={index===tokens.length-1} onClick={()=>select(index+1)}><ChevronRight size={16}/></button>
    </div>
    <div className="creation-memory" data-linked={assigned}>
      <div><small>Local variable</small><b>{index===0?'Student':assigned?'a · reference':'a · unassigned'}</b></div>
      <svg viewBox="0 0 60 20" aria-hidden="true">
        <path pathLength="1" d="M1 10H57M49 3L57 10L49 17" fill="none" stroke="currentColor" strokeWidth="2"/>
      </svg>
      <div data-present={allocated}><small>Heap</small><b>{!allocated?'No object':index===3?'Default fields':index===4?'Constructor runs':'Student instance'}</b></div>
    </div>
    <p aria-live="polite"><span key={index}>{explanation}</span></p>
  </figure>
}
