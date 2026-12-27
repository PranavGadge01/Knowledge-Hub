import { lab, choices, frame, path, ledger, queue, gauge, slots, routes, exchange } from './model'

export const chapter29 = [
lab('Does a lost heartbeat remove an instance immediately?',choices('Heartbeat',['Keep renewing','Disconnect']),
    ['Register','Renewal due','Check lease','Fetch list'],(down,t)=>{
      const age=down?[0,10,35,40][t]:[0,0,5,0][t]
      const evicted=down&&t>=2
      return frame(evicted?'Entry removed':'Entry listed',
        'Illustrative 30 s lease with eviction allowed. A registry check and a client refresh are separate events.',
        path(t,'Instance',down&&t?'!No renewal':'Heartbeat','Registry','Local cache'),
        gauge('Time since last renewal',Math.min(age/30,1),age+' s'),
        ledger(['Registry',evicted?'!Empty':'A'],['Cached list',down&&t===3?'!Empty':'A']))
    }),
  lab('Why do two callers see different addresses?',choices('Catalog address',['Keep :8101','Move to :8110']),
    ['Register','Refresh A','Call B','Refresh B'],(m,t)=>{
      const now=m?':8110':':8101'
      return frame(m&&t===2?'B contacted a retired port':'Registry advertises '+now,
        'The client resolves a logical service name from its local snapshot. Only a refresh brings B up to date.',
        queue('Registry and cached endpoints',['*Registry '+now,'A '+(t?now:':8101'),'B '+(t===3?now:':8101')]),
        ledger(['B lookup',t===3?'+Connected':t===2&&m?'!Connection refused':':8101'],['Stale readers',String(m?(t===0?2:t===3?0:1):0)]))
    }),
  lab('How many requests reach each instance?',choices('Pool after request 3',['A, B and C','Remove B','Only A']),
    ['First three','Update pool','Next three'],(v,t)=>{
      const pool=t?['ABC','AC','A'][v]:'ABC'
      const requests=t===2?'ABC'+slots(3,i=>pool[i%pool.length]).join(''):'ABC'
      return frame('Active pool · '+pool.split('').join(', '),
        'This teaching policy starts a new rotation at A after each refresh. An excluded instance keeps its historical count.',
        routes('Balancer',['A','B','C'].map(id=>(pool.includes(id)?'*':'!')+id+' · '+
          (requests.split(id).length-1)+(pool.includes(id)?(requests.split(id).length===2?' call':' calls'):' · offline')),
          t===1?[]:requests.slice(-3).split('').map(id=>'ABC'.indexOf(id))),
        queue('Request destinations',requests.split('').map((id,i)=>i>2?'*'+id:id)))
    }),
  lab('Which route handles /api/courses/1?',choices('Routing',['GET first','POST request','Catch-all first']),
    ['Match','Select','Forward'],(v,t)=>{
      const hit=v===0
      return frame(t?hit?'Route · catalog':'Route · default':'Test the predicates',
        'The specific rule requires GET and the course prefix. A catch-all also matches, so its position matters.',
        routes(v===1?'POST':'GET',[t&&hit?'*Catalog':'Catalog',t&&!hit?'*Default':'Default'],t===2?[hit?0:1]:[]),
        ledger(['First predicate',v===2?'+Any path':hit?'+GET + path':'!Wrong method'],['Forwarded path',t===2?hit?'/courses/1':'/api/courses/1':'pending']))
    }),
  lab('Which filters observe the response?',choices('Authorization',['Allow','Deny']),
    ['Start timer','Check access','Route','Unwind'],(deny,t)=>frame(deny&&t>0?'403 at the edge':t===3?'200 at the edge':'Waiting for response',
      'The outer timer surrounds the authorization filter. A denial skips the upstream handler. The timer can still record the result.',
      exchange(['Timer','Policy','Catalog'],deny?[
        [0,1,'Check access'],[1,0,'!403 · denied']
      ]:[
        [0,1,'Check access'],[1,2,'Forward GET'],[2,1,'+200 · course'],[1,0,'+200 · finish']
      ],deny?(t===3?2:1):[1,1,2,4][t]),
      ledger(['Policy',!t?'pending':deny?'!Denied':'+Allowed'],['Upstream calls',String(t>1&&!deny?1:0)],
        ['Outer timer',t===3?'+Stopped':'*Running']))),
]
