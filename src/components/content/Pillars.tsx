import { useState } from 'react'
import { ArrowRight, Check, LockKeyhole, X } from 'lucide-react'

const examples = [
  { title:'Encapsulation', hint:'Protect state', choices:['Set 85','Set 120'],
    code:['student.setMark(85);','student.setMark(120);'],
    result:['85 saved','120 rejected'],
    detail:['The private mark changes only after the setter checks the range 0–100.','The setter rejects 120 before assignment. The last valid mark stays unchanged.'] },
  { title:'Abstraction', hint:'Hide complexity', choices:['Use the method','Look inside'],
    code:['report.average();','return (80 + 90) / 2.0;'],
    result:['85.0','85.0'],
    detail:['The caller asks for the average without handling the calculation.','With marks 80 and 90, the method adds the marks and divides by the count. The caller still sees 85.0.'] },
  { title:'Inheritance', hint:'Extend behavior', choices:['Inherited method','Student method'],
    code:['student.getName();','student.getRollNumber();'],
    result:['"Amit"','101'],
    detail:['Student extends Person. Its instances inherit the public getName() method.','Student adds a roll number alongside the name it inherits through Person.'] },
  { title:'Polymorphism', hint:'One operation, different implementations', choices:['Pass at 40','Pass at 50'],
    code:['GradingPolicy p = new Standard();','GradingPolicy p = new Strict();'],
    result:['Pass','Fail'],
    detail:['With a threshold of 40, the standard policy passes a score of 45.','With a threshold of 50, the strict policy fails the same score. Only the receiver changes.'] },
]

function Sketch({ index, alternate }: {index:number; alternate:boolean}) {
  return <svg viewBox="0 0 112 80" className="pillar-sketch" aria-hidden="true" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
    {index===0 && <>
      <rect x="32" y="20" width="70" height="51" rx="9" fill="#a4caff" stroke="#2362cd"/>
      <rect x="27" y="15" width="70" height="51" rx="9" fill="#e1efff" stroke="#3165df"/>
      <circle cx="49" cy="34" r="8" fill="#185aff"/>
      <path d="M36 53q1-10 13-10t13 10" fill="#185aff"/>
      <path d="M70 32h16m-16 9h11" stroke="#7198de" strokeWidth="4"/>
      <path d="M13 45v-8a10 10 0 0 1 20 0v8" stroke="#1957db" strokeWidth="5"/>
      <rect x="5" y="43" width="36" height="26" rx="6" fill={alternate?'#ff7981':'#ffc445'}/>
      <path d="M23 54v6" stroke="#182856" strokeWidth="5"/>
    </>}
    {index===1 && <>
      <path d="M17 26h20m-20 28h20m38-14h22" stroke="#6d99eb" strokeWidth="3"/>
      <circle cx="12" cy="26" r="8" fill="#7ba9ff"/><circle cx="12" cy="54" r="8" fill="#7ba9ff"/>
      <rect x="33" y="12" width="45" height="56" rx="9" fill="#145aff"/>
      <path d={alternate?'M46 28h18m-9-9v18m-10 8h20m-13 12h5':'m49 31-7 10 7 8m13-18 7 10-7 8' } stroke="white" strokeWidth="3"/>
      <path d="M98 29q2 9 12 11-10 2-12 11-2-9-12-11 10-2 12-11" fill="#ffba2a"/>
    </>}
    {index===2 && <>
      <path d="M56 21v18H25v16m31-16h31v16" stroke="#6395eb" strokeWidth="3"/>
      <rect x="34" y="7" width="44" height="23" rx="6" fill={alternate?'#b6d6ff':'#145aff'}/>
      <rect x="5" y="50" width="40" height="22" rx="6" fill={alternate?'#145aff':'#77a6ff'}/>
      <rect x="67" y="50" width="40" height="22" rx="6" fill="#a3c9ff"/>
      <path d="M47 18h18M16 61h18m44 0h18" stroke="white" strokeWidth="4"/>
    </>}
    {index===3 && <>
      <path d="M19 40h18q8 0 8-8v-6q0-8 8-8h20m-36 22q8 0 8 8v6q0 8 8 8h20" stroke="#9fbeed"/>
      <path d={alternate?'M19 40h18q8 0 8 8v6q0 8 8 8h20':'M19 40h18q8 0 8-8v-6q0-8 8-8h20'} stroke="#145aff" strokeWidth="4"/>
      <circle cx="16" cy="40" r="13" fill="#145aff"/>
      <circle cx="87" cy="18" r="14" fill={alternate?'#9fbdec':'#088769'}/>
      <path d="m80 18 5 5 9-10" stroke="white" strokeWidth="3"/>
      <rect x="73" y="48" width="28" height="28" rx="7" fill={alternate?'#de4259':'#9fbdec'}/>
      <path d="m82 57 10 10m0-10-10 10" stroke="white" strokeWidth="3"/>
    </>}
  </svg>
}

export function Pillars() {
  const [index,select] = useState(0)
  const [mode,choose] = useState(0)
  const item = examples[index]
  const Icon = index===0 ? LockKeyhole : index===3 ? mode ? X : Check : ArrowRight
  return <figure className="diagram oop-figure pillars">
    <div className="pillar-choices" role="group" aria-label="The four pillars of object-oriented programming">
      {examples.map((example,i)=><button key={example.title} type="button" className="diagram-card" aria-pressed={i===index}
        onClick={()=>{select(i);choose(0)}}>
        <Sketch index={i} alternate={index===i && !!mode}/>
        <strong>{example.title}</strong><span>{example.hint}</span>
      </button>)}
    </div>
    <div className="pillar-example">
      <div className="sim-controls">{item.choices.map((label,i)=>
        <button key={label} type="button" className="button" aria-pressed={i===mode} onClick={()=>choose(i)}>{label}</button>)}</div>
      <div aria-live="polite">
        <div className="example-line"><code>{item.code[mode]}{index===3 && ' p.grade(45);'}</code>
          <b data-negative={!!mode && (index===0||index===3)}><Icon size={15}/>{item.result[mode]}</b>
        </div>
        <p>{item.detail[mode]}</p>
      </div>
    </div>
    <figcaption>Choose a pillar, then switch between the two examples to see what changes.</figcaption>
  </figure>
}
