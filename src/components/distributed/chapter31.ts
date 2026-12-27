import { lab, choices, range, frame, path, ledger, scale } from './model'

export const chapter31 = [
lab('Should this container be restarted?',choices('Dependency',['Required','Optional','Process stuck']),
    ['Healthy','Fault','Probe'],(v,t)=>{
      const dead=t>0&&v===2, ready=t===0||v===1
      return frame(t<2?'Probe cycle '+(t+1):dead?'Restart after threshold':ready?'Keep serving':'Remove from traffic',
        'Only an internal fault fails liveness here. The readiness policy includes the catalog only when every useful request needs it.',
        path(t?1:2,'Router',ready?'Enrollment':dead?'!Stuck':'!Unready',t&&v!==2?'!Catalog':'Catalog'),
        ledger(['Liveness',dead?'!DOWN':'+UP'],['Readiness',ready?'+UP':'!DOWN'],['Useful work',ready?t?'Local reads':'All requests':'No traffic']))
    }),
  lab('Can a mean hide a slow request?',range('Fifth sample',50,1000,50,600,' ms'),
    ['Collect','Slow call','Summarize'],(ms,t)=>{
      const total=200+(t?ms:0),count=t?5:4, max=t?ms:50
      return frame('Mean '+total/count+' ms · max '+max+' ms',
        'With this tiny sample the nearest-rank p95 is the largest value. Production timers need enough observations and a suitable histogram.',
        scale(' ms',1000,...[50,50,50,50,t?ms:0].map((n,i):[string,number,number]=>['Call '+(i+1),0,n])),
        ledger(['Timer',total+' ms / '+count+' calls'],['p95',t===2?max+' ms':'pending']))
    }),
  lab('Can you find the catalog error for request A?',choices('Context',['Forward ID','Drop ID']),
    ['Ingress','Interleave','Filter A'],(drop,t)=>frame(t<2?'Two requests share the log':drop?'One correlated entry':'Two correlated entries',
      drop?'The catalog emitted a new ID. A filter by A cannot recover the missing link.':'The service name and correlation ID reconnect events despite interleaving.',
      path(t,'Edge · A',drop&&t?'!No header':'Forward A',!t?'Catalog':drop?'!Catalog · C':'Catalog · A'),
      ledger(['09:02:01 · edge','*A · start'],['09:02:02 · edge',!t?'waiting':t===2?'filtered':'B · start'],
        ['09:02:03 · catalog',!t?'waiting':drop?t===2?'filtered':'!C · error':'!A · error'],['09:02:04 · edge',t===1?'+B · 200':'—']))),
  lab('Which child controls the response time?',range('Catalog duration',30,300,30,180,' ms'),
    ['Sequential','Parallel','Join'],(n,t)=>{
      const b=t?10:10+n, end=Math.max(10+n,b+120)+10
      return frame('Root span · '+end+' ms',t===2?(n===120?'Both branches finish together.':n>120?'Catalog finishes last. Shorten it before optimizing the other branch.':'The 120 ms policy call is now the bottleneck.'):'The parent spends 10 ms before and after its children. Overlap changes the critical path.',
        scale(' ms',450,['Request',0,end],['Catalog',10,10+n],['Policy',b,b+120],['Finish',end-10,end]),
        ledger(['Time saved',t?Math.min(n,120)+' ms':'0 ms'],
          ['Join waits for',t!==2?'—':n===120?'*Both branches':n>120?'*Catalog':'*Policy'],
          ['Parent ID','span 01']))
    }),
  lab('Why did a successful request leave no trace?',choices('Telemetry',['Exported','Not sampled','Exporter down']),
    ['Instrument','Sample','Export'],(v,t)=>frame(t===2?['Trace searchable','No recording','Delivery failed'][v]:'Request succeeded',
      'The request counter advances independently. A different trace backend cannot restore spans that were never recorded.',
      path(v===1&&t?1:t,'Application',v===1&&t?'!Dropped':'Sampler',v===2&&t===2?'!Exporter':'Collector'),
      ledger(['Request count','+1'],['Recorded spans',!t?'pending':v===1?'0':'3'],['Trace backend',t<2?'waiting':v?'!No trace':'+1 trace · 3 spans']))),
]
