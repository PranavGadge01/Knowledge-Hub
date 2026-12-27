import { lab, choices, range, frame, path, ledger, queue, scale, slots } from './model'

export const chapter28 = [
lab('How long is the student waiting?',range('Worker time',100,900,100,500,' ms'),
    ['Blocking','Accepted','Finished'],(ms,t)=>frame((t?50:50+ms)+' ms until reply',
      ['A synchronous response waits for the work to finish.','202 acknowledges acceptance. Poll the status URL to learn the outcome.','A later read can finally show the completed result.'][t],
      scale(' ms',950,['User waits',0,t?50:50+ms],['Worker',50,t===1?50:50+ms]),
      ledger(['HTTP',t===1?'202 Accepted':'200 OK'],['State',t===1?'*Pending':'+Finished']))),
  lab('Which outcome should the client return?',choices('Upstream',['200 with JSON','404 missing','Read timeout']),
    ['Send GET','Wait','Map result'],(v,t)=>frame(['One blocking request','Thread waits for a result',['Use the course','Report absence','Report unavailability'][v]][t],
      'Both synchronous clients occupy the calling thread. A timeout leaves the existence of the course unknown.',
      path(t,'Enrollment','Catalog',t<2?'Result':['Course 1','!404','!503'][v]),
      scale(' ms',1500,['Thread',0,t?[80,60,1500][v]:0]),
      ledger(['Body',t<2?'waiting':['+Spring · 30','!No course','!No reply'][v]]))),
  lab('Can requests overlap on the same event loop?',choices('Parallelism',['One at a time','Two in flight']),
    ['Subscribe','First batch','All four'],(v,t)=>{
      const lanes=v+1, elapsed=[0,100,400/lanes][t]
      return frame(elapsed+' ms elapsed · '+elapsed/100*lanes+' complete',
        'Each lookup takes 100 ms. Overlap cuts wall time at the cost of more simultaneous upstream work.',
        scale(' ms',400,...['A','B','C','D'].map((id,i):[string,number,number]=>{
          const start=Math.floor(i/lanes)*100
          return [id,start,elapsed>start?start+100:start]
        })),queue('First batch',slots(lanes,i=>t?'+Done '+(i+1):'*GET '+(i+1))))
    }),
  lab('What does a declarative call actually send?',choices('Provider route',['/courses/1','/v2/courses/1']),
    ['Interface','Resolve','Exchange'],(v,t)=>frame(t===2?v?'Route mismatch':'Contract satisfied':'Find course 1',
      'Both Feign and Spring HTTP interfaces turn declared mappings into requests. The provider moved independently.',
      path(t,'find(1)','HTTP proxy',v&&t===2?'!404':'Catalog'),
      ledger(['Client path',t?'GET /courses/1':'@GetExchange'],['Provider',v?'/v2/courses/1':'/courses/1'],['Result',t===2?v?'!404':'+200':'pending']))),
  lab('Did the write finish before the timeout?',range('Caller deadline',100,800,50,400,' ms'),
    ['Send','Commit','Response'],(limit,t)=>{
      const clock=[0,300,600][t],lost=clock>limit
      return frame(lost?'Caller timed out':t===2?'201 reached the caller':'Waiting',
        lost?'An expired deadline does not cancel a remote commit. Query the same request ID before retrying.':'The server writes at 300 ms. The reply arrives at 600 ms, inclusive of the deadline in this model.',
        scale(' ms',800,['Budget',0,limit],['Waiting',0,Math.min(clock,limit)],['Server',0,clock]),
        ledger(['Database',t?'+Booking saved':'Empty'],['Caller',lost?'!Unknown':t===2?'+Confirmed':'Waiting']))
    }),
]
