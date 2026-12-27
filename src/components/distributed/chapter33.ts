import { lab, choices, frame, path, ledger, queue, exchange } from './model'

export const chapter33 = [
lab('Which token belongs at the enrollment API?',choices('Client',['Valid flow','Wrong verifier','Send ID token']),
    ['Authorize','Return code','Exchange','Use token'],(v,t)=>{
      const blocked=v===1&&t>=2
      return frame(blocked?'Code exchange rejected':t<3?['Store a challenge','Return a short-lived code','Issue tokens'][t]:v===2?'401 · invalid audience':'Access token accepted',
        'Keycloak checks the verifier at exchange. The ID token describes sign-in to the client. The access token is intended for the API.',
        exchange(['Portal','Keycloak','API'],[
          [0,1,'Challenge'],[1,0,'Code + state'],[0,1,v===1?'!Bad verifier':'Code + verifier'],
          [1,0,blocked?'!Rejected':'+Tokens'],[0,2,v===2?'!ID token · 401':'+Access token · 200']
        ],t<2?t+1:blocked?4:t+2),
        ledger(['Code',!t?'pending':blocked?'!Rejected':t===1?'issued':'consumed'],['API credential',blocked||t<3?'—':v===2?'!ID token':'+Access token']))
    }),
  lab('Which trust check stops this access token?',choices('Token',['Valid','Untrusted','Expired','Wrong issuer','Wrong audience']),
    ['Signature','Time','Issuer','Audience'],(v,t)=>{
      const checks=['Signature','Time','Issuer','Audience']
      const failed=v>0&&t>=v-1
      return frame(failed?'401 · '+checks[v-1]+' failed':t===3?'Identity accepted':'Checking '+checks[t],
        'This diagram orders independent requirements for teaching. A trusted identity still needs permission for the operation.',
        queue('Required checks',checks.map((c,i)=>i>t||failed&&i>v-1?c:v===i+1?'!'+c:'+'+c)),
        ledger(['Issuer · expect A',v===3?'!realm B':'realm A'],['Expires · now 10:00',v===2?'!09:59':'10:15'],['Audience · expect enrollment',v===4?'!catalog only':'enrollment']))
    }),
  lab('May this caller read booking 7?',choices('Caller',['Owner','Anonymous','Missing scope','Other owner']),
    ['Gateway','Resource server','Permission','Owner'],(v,t)=>{
      const reject=v===1?0:v===2?2:v===3?3:4, stop=t>=reject
      return frame(stop?v===1?'401 · sign in':'403 · forbidden':t===3?'200 · booking 7':'Check passed',
        'An edge login alone cannot prove ownership. Check the resource in its own service before returning data.',
        path(Math.min(t,reject),v===1?'!No token':'Gateway','API',v===2&&t>=2?'!Scope':'Scope',v===3&&t===3?'!Owner':'Booking'),
        ledger(['Caller',['A','Guest','A','B'][v]],['Effective scope',v===1||v===2?'none':'bookings.read'],['Booking owner','A']))
    }),
  lab('Whose authority does a background job carry?',choices('Grant',['Service account','User delegation','Wrong scope']),
    ['Choose grant','Acquire','Call'],(v,t)=>frame(t===2?(v===2?'403 · missing events.write':'Write permitted'):v===1?'User and client':'Machine identity',
      'A client credentials grant represents the service. A user-specific action requires an appropriate user context.',
      path(t,v===1?'User':'Worker','Keycloak',v===2&&t===2?'!Forbidden':'Events API'),
      ledger(['Grant',v===1?'authorization_code':'client_credentials'],['Principal',!t?'pending':v===1?'Student A':'relay-job'],['Scope',!t?'pending':v===2?'events.read':'events.write']))),
  lab('Does a protected channel guarantee access?',choices('Peer',['Trusted worker','Wrong hostname','No client cert','No permission']),
    ['Server TLS','Client mTLS','Policy'],(v,t)=>{
      const failed=v>0&&t>=v-1
      return frame(failed?v===3?'403 · policy denied':'TLS handshake stopped':t===2?'Service call accepted':'Peer verified',
        'The model requires mutual TLS. A valid certificate authenticates a peer. Resource access still depends on policy.',
        queue('Trust boundary',['Server name','Client cert','Authority'].map((s,i)=>i>t||failed&&i>=v?s:(i===v-1?'!':'+')+s)),
        ledger(['Server',v===1?'other.internal':'catalog.internal'],['Caller',v===2?'absent':'enrollment'],['Operation','courses.read']))
    }),
]
