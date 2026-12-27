import { lab, choices, range, frame, path, ledger, queue, gauge, slots, routes } from './model'

export const chapter32 = [
lab('Can a new reader replay a processed event?',choices('Broker model',['RabbitMQ queue','Kafka log']),
    ['Publish','Consume','New reader'],(log,t)=>frame(t<2?'Three events published':log?'New group can replay':'Queue is empty',
      log?'A second group starts at the earliest retained offset in this example.':'Competing workers share one queue. Acknowledged deliveries have left it.',
      queue(log?'Retained log':'Work queue',slots(3,i=>t&&!log?'Empty':'*E'+(i+1))),
      ledger(['First readers',!t?'waiting':log?'Group A · 3':'A · 2, B · 1'],['Late reader',t===2?log?'+3 events':'0 events':'—']))),
  lab('Which partition receives the next event?',choices('Key distribution',['Alternating IDs','One hot course','No stable key']),
    ['First pair','Four events','All six'],(v,t)=>{
      const ids=slots(2*t+2,i=>'C'+(v===1?1:1+i%2)+'·'+(i+1))
      const picks=ids.map((id,i)=>v===2?[0,1,1,0,0,1][i]:Number(id[1])%2)
      const line=(p:number)=>{const events=ids.filter((_,i)=>picks[i]===p);return events.length?events.map((id,i)=>(id===ids.at(-1)?'*':'')+i+' → '+id):['Empty']}
      return frame('P0 · '+picks.filter(p=>p===0).length+'  /  P1 · '+picks.filter(p=>p===1).length,
        v===2?'Course 1 can land on both partitions without a stable key.':v?'One key serializes all writes on P1.':'The model uses ID modulo two. Each partition retains append order.',
        routes(ids.at(-1)!,[0,1].map(p=>{
          const count=picks.filter(j=>j===p).length
          return (picks.at(-1)===p?'*':'')+'P'+p+' · '+count+(count===1?' event':' events')
        }),[picks.at(-1)!]),
        queue('P0 · offset → event',line(0)),queue('P1 · offset → event',line(1)))
    }),
  lab('When does an extra consumer become idle?',range('Consumers in one group',1,5,1,4),
    ['Assign','Process','Commit'],(n,t)=>{
      const owner=slots(3,i=>'P'+i+' → '+String.fromCharCode(65+i%n))
      return frame(Math.max(0,n-3)+' idle · '+Math.min(n,3)+' assigned',
        'Three partitions have four records each. One record per assigned partition completes in this round. Lag here uses the committed next offset.',
        queue('Owners',owner),queue('Group members',slots(n,i=>(i>=3?'':'*')+String.fromCharCode(65+i)+(i>=3?' idle':''))),
        queue('One partition · offsets 0–3',[!t?'*0':t===1?'+0 done':'+0 saved',t?'*1 next':'1','2','3']),
        ledger(['Processed',t?'3':'0'],['Position after poll',t?'1':'0'],
          ['Committed next per partition',t===2?'1':'0'],['Total lag',t===2?'9':'12']))
    }),
  lab('What survives a consumer crash?',choices('Crash point',['Before write','After commit','Ack too early']),
    ['Confirm','Crash','Redeliver'],(v,t)=>frame(!t?'Publisher confirmed':v===2?'Work lost':t===1?'Unacked delivery':v?'Duplicate delivery':'Recovered',
      v===2?'The broker already removed the message. The effect never committed.':'Only the consumer acknowledgement settles this delivery. A unique event ID suppresses duplicate effects.',
      path(t,'Producer','Broker',v===2&&t?'!Lost':'Consumer'),
      ledger(['Broker',!t?'Confirmed':v===2?'Acknowledged':t===1?'Unacked':'Redelivered'],['Committed effects',String(t&&v===1||t===2&&!v?1:0)],['Duplicate ignored',t===2&&v===1?'+Yes':'—']))),
  lab('When should a failing delivery be parked?',choices('Failure',['Transient','Bad payload','Repair and replay']),
    ['Try','Retry','Park','Redrive'],(v,t)=>frame(!t?'Attempt 1 failed':v===0?'Recovered':t===1?'Attempts exhausted':v===2&&t===3?'Replayed safely':'Dead-letter queue',
      'This policy allows one retry. Replay uses the same event ID after correcting the cause.',
      queue('Attempts',['!1',!t?'—':v?'!2':'+2',v===2&&t===3?'+Replay':'—']),
      ledger(['Parked',t>=2&&v>0&&!(t===3&&v===2)?'1':'0'],['Applied effects',t>0&&v===0||v===2&&t===3?'+1':'0']))),
  lab('Who returns a seat after payment fails?',choices('Payment',['Success','Declined','Release delayed']),
    ['Hold','Charge','Compensate','Reconcile'],(v,t)=>{
      const release=v>0&&(t===3||t===2&&v===1)
      return frame(release?'Cancelled':!t?'Seat held':v?'Cancellation pending':'Confirmed',
        'Each step commits locally. A release is a separate business action and must tolerate repetition.',
        gauge('Free seats',release?1:0,release?'1 / 1':'0 / 1'),
        ledger(['Reservation',release?'+Released':'Held'],['Payment',!t?'pending':v?'!Declined':'+Captured'],['Release',!v||t<2?'—':release?'+Confirmed':'!Retry queued']))
    }),
  lab('Can the database and broker disagree?',choices('Delivery',['Two writes','Outbox','Lost confirmation']),
    ['Commit','Crash','Relay','Recover'],(v,t)=>{
      const published=v===0?0:t<2?0:v===2&&t===3?2:1
      return frame(!v&&t?'Notification lost':published===2?'Two deliveries · one effect':published?'Event delivered':'Booking committed',
        !v?'A crash before publish left no durable intent to retry.':'The local transaction stores event E7 alongside the booking. The consumer deduplicates by E7.',
        path(!v?0:Math.min(t,2),'Booking DB',v?'Outbox':'!No intent','Broker'),
        ledger(['Outbox E7',!v?'absent':t<2||t===2&&v===2?'pending':'+sent'],['Deliveries',String(published)],['Consumer effects',String(Math.min(1,published))]))
    }),
]
