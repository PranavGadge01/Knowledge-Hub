import { lab, choices, range, frame, path, ledger, queue, scale, gauge, slots, routes, exchange } from './model'

export const chapter27 = [
lab('How much changes with a new course title?',choices('Release unit',['One application','Two services']),
    ['Edit','Build','Deploy'],(split,t)=> {
      const units=split?['catalog.jar','enrollment.jar']:['academy.jar']
      return frame([ 'Change the catalog module', 'Package '+units[0], split?'Enrollment stays on v1':'Both modules restart'][t],
        split?'The old enrollment release still needs the same course contract.':'A shared process gives both modules one deployment lifecycle.',
        queue('Build units',units.map((u,i)=>i?'v1 · '+u:(t?'*v2 · ':'*v1 · ')+u)),
        ledger(['Catalog',t===2?'+v2':'v1'],['Enrollment',!split&&t===2?'+v2':'v1'],['Modules restarted',t<2?'0':split?'1':'2']))
    }),
  lab('Can two people claim the final seat?',choices('Decision',['Separate reads','Lock and recheck']),
    ['Read','A books','B requests'],(locked,t)=>frame(t<2?'One seat for two requests':locked?'One booking · no seats':'Two promises · one seat',
      locked?'B must read the remaining count after A commits.':'Both readers saw one seat. Writing the same zero twice hides the extra promise.',
      exchange(['A','Seat row','B'],[
        [0,1,locked?'Lock · 1 left':'Read 1'],[2,1,locked?'Wait for lock':'Read 1'],
        [0,1,'Commit · 0 left'],[1,2,locked?'!Read 0 · reject':'!Stale read · booked']
      ],t+2),
      gauge('Seats remaining',t===0?1:0,t===0?'1 / 1':'0 / 1'),
      ledger(['Buyer A',t?'+Reserved':'Read 1'],['Buyer B',t===2?locked?'!409 · sold out':'!Also reserved':locked?'Waiting for lock':'Read 1'] ))),
  lab('Who sees the new course name?',choices('Read model',['Live lookup','Local projection']),
    ['Rename','Read','Deliver event'],(copy,t)=>frame(copy&&t<2?'One revision behind':'Names agree',
      copy?'A delayed event leaves the local projection readable but temporarily stale.':'A live lookup reads the owner each time. It adds a remote dependency.',
      path(t,'Catalog DB',copy?'Event stream':'GET /courses/1',copy?'Local view':'Enrollment'),
      ledger(['Owner','Spring II · v2'],['Displayed',copy&&t<2?'!Spring · v1':'+Spring II · v2']))),
  lab('Should traffic move to the new process?',choices('Contract',['Compatible','Missing name']),
    ['Local','Probe v2','Decide'],(bad,t)=>frame(['Adapter calls the module','Compare the consumer contract',bad?'Keep the local route':'Switch to the HTTP adapter'][t],
      bad?'The consumer requires a name. A successful HTTP status alone cannot authorize cutover.':'Keep an old reader available until the new route passes its checks.',
      routes(t===1?'Probe':'Course port',[t===2&&!bad?'Local module':'*Local module',
        !t?'Catalog API':bad?'!Invalid DTO':'*Catalog API'],[!t||bad&&t===2?0:1]),
      ledger(['Test result',!t?'pending':bad?'!name absent':'+id, name, duration'],['Remote traffic',t===2&&!bad?'100%':'0%']))),
  lab('How reliable is a chain of required calls?',range('Required services',1,6,1,3),
    ['One service','Independent','Shared outage'],(n,t)=>{
      const p=.999**(t===1?n:1)
      return frame(((1-p)*43200).toFixed(1)+' min expected down per 30 days',
        ['Each service is available 99.9% of the time.','Multiply the independent success probabilities. Every call must succeed.','All services here fail in exactly the same intervals. Multiplication would overstate the downtime.'][t],
        queue('Required for success',slots(t?n:1,i=>'*S'+(i+1))),
        gauge('Joint availability',p,(p*100).toFixed(3)+'%'),
        scale(' min',260,['Unavailable',0,Number(((1-p)*43200).toFixed(1))]))
    }),
]
