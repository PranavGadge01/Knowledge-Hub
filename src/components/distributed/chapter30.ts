import { lab, choices, range, frame, path, ledger, queue, scale, gauge, slots } from './model'

export const chapter30 = [
lab('Which timeout will this process use?',choices('Config request',['Dev · main','Prod · main','Prod · v1','Server down']),
    ['Local','Fetch','Resolve'],(v,t)=>frame(t===2?['900 ms','400 ms','600 ms','Boot fails'][v]:'Local default · 1,500 ms',
      'A required import fails closed if the server is unreachable. In the other cases the imported value overrides this local default.',
      path(t,'Enrollment','Config Server',v===3&&t?'!Unavailable':'Repository'),
      ledger(['Request',['/enrollment/dev/main','/enrollment/prod/main','/enrollment/prod/v1','/enrollment/prod/main'][v]],['Imported',!t?'pending':['900 ms','400 ms','600 ms','!missing'][v]],['Process',t===2?v===3?'!Stopped':'+Ready':'Starting']))),
  lab('Does a commit update every replica?',choices('Rollout',['Restart one','Restart both','Roll back']),
    ['Publish','Replace A','Reconcile'],(v,t)=>{
      const a=t===0||t===2&&v===2?600:400,b=t===2&&v===1?400:600
      return frame(a===b?'Uniform fleet':'Mixed revisions',
        'Here settings bind at startup. A 500 ms lookup succeeds at 600 ms and exceeds a 400 ms deadline.',
        scale(' ms',600,['A timeout',0,a],['Lookup',0,500],['B timeout',0,b]),
        queue('Same request, different instances',[a<500?'!A timeout':'+A OK',b<500?'!B timeout':'+B OK']))
    }),
  lab('When does the breaker permit another call?',choices('Recovery',['Probe succeeds','Probe fails','Below threshold']),
    ['Observe','Evaluate','After 10 s','Probe'],(v,t)=>{
      const trip=v!==2, count=t?4:3, failures=trip&&t?2:1
      const state=!t||!trip?'Closed':t===1?'Open':t===2?'Half-open':v?'Open':'Closed'
      return frame(state,!t?'Three calls cannot meet a four-call minimum.':!trip?'One failure in four stays below 50%.':t===1?'Two failures meet the threshold. The next ordinary call is rejected.':t===2?'After the wait, one trial is allowed in this policy.':v?'The failed probe restarts the open wait.':'This single permitted probe succeeded. A new window begins.',
        queue('Original four-call window',['+OK','!Fail','+OK',t?trip?'!Fail':'+OK':'…']),
        gauge('Failure rate in that window',failures/count,Math.round(100*failures/count)+'%'),
        {kind:'breaker',state})
    }),
  lab('Should another attempt fit the budget?',choices('Failure',['503 then OK','Still down','Invalid input']),
    ['Attempt 1','Back off','Attempt 2','Budget'],(v,t)=>{
      const retry=v!==2, second=retry&&t>=2, end=second?250:retry&&t?150:100
      return frame(v===2?'400 · stop':t===3&&v?'Stop before 450 ms':second?v?'503 again':'200 · recovered':t?'50 ms delay':'503 · temporary',
        v===2?'Repeating an unchanged invalid request cannot fix it.':second&&v?'A 100 ms delay plus a 100 ms call would exceed the 400 ms deadline.':'The first call costs 100 ms. Only retry when the operation is safe to repeat.',
        scale(' ms',450,['Call 1',0,100],['Wait',100,retry&&t?150:100],['Call 2',150,second?250:150],['Deadline',0,400]),
        ledger(['Time spent',end+' ms'],['Time left',(400-end)+' ms'],
          ['Third attempt',t<3?'—':v===1?'!200 ms > 150 ms':v===2?'Invalid input':'Already successful']))
    }),
  lab('Which arrivals get a permit?',range('Requests in the first second',1,8,1,5),
    ['Burst','Refill','Two more'],(n,t)=>frame((Math.min(n,3)+(t===2?2:0))+' admitted · '+Math.max(0,n-3)+' rejected',
      'Three permits reset each second. Waiting is disabled. Rejected requests must be resubmitted by a caller.',
      queue('First window',slots(n,i=>(i<3?'+':'!')+(i+1))),
      queue('Second window',slots(3,i=>!t?'—':t===2&&i<2?'+Used':'*Free')),
      gauge('Permits left in current window',(!t?Math.max(0,3-n):t===1?3:1)/3,String(!t?Math.max(0,3-n):t===1?3:1)))),
  lab('Can enrollment still obtain a thread?',choices('Four slots',['Shared','Reserve one']),
    ['Slow reads','New write','Release'],(reserve,t)=>frame(t===0?'Four slow reads arrive':reserve?'Write admitted':'Write rejected',
      reserve?'One read is rejected to preserve a slot for enrollment.':'All slots were occupied at arrival. A later release cannot rescue an already rejected write.',
      queue('Concurrent work',slots(4,i=>t===2?'Free':reserve&&i===3?t?'*Write':'Reserved':'Read '+(i+1))),
      ledger(['Read rejections',String(reserve)],['Write',!t?'pending':reserve?'+Allowed':'!No slot']))),
]
