const drawings=[
  <g><path d="M14 14h71v46H14zM19 19h61v36H19zM14 60 5 68h88l-8-8M6 69l4 3h80l3-3M19 26h61M19 64h61"/><path stroke="var(--accent)" strokeWidth="2" d="M28 34l7 6-7 5m12 0h12"/><path d="M24 22h2m3 0h2m3 0h2m28 15h10m-15 4h15m-10 4h10"/></g>,
  <g transform="rotate(-30 49 38)"><path d="M37 25h24v25H37zM6 28h25v19H6zm61 0h25v19H67zM31 38h6m24 0h6M6 37h25m36 0h25M14 28v19m9-19v19m52-19v19m9-19v19M44 25v-9h10v9m-5 26v7m0-43V7M37 50l6 5h12l6-5M36 64q14-16 26 0H36zM49 64v6"/><circle cx="49" cy="37" r="6"/><path stroke="var(--accent)" d="M38 70q11 8 21 0M34 75q15 9 30 0"/></g>,
  <g><path d="M40 52V26Q41 12 50 4q9 8 10 22v26zm0-14-10 11v10l10-6m20-15 10 11v10l-10-6M41 45h18M43 17h14M45 53l-2 5h14l-2-5M13 69h75M34 73h35M21 68V31h8v18m-8-9 8-9m-8 19 8-9m-8 20 8-9"/><circle cx="50" cy="29" r="5"/><path stroke="var(--accent)" d="M45 61v5m5-5v10m5-10v5"/></g>
]
export function VolumeArt({index}:{index:number}){
  if(index<3)return <span aria-hidden="true" className="volume-art engraving" style={{backgroundPosition:index*50+'% center'}}/>
  return <svg className="volume-art" viewBox="0 0 100 80" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinejoin="round" aria-hidden="true">
    {drawings[index-3]??drawings[0]}
  </svg>
}

export function QuietBear({rest=false}:{rest?:boolean}){
  return <svg width="210" viewBox="0 0 210 110" aria-hidden="true" fill="none" stroke="var(--muted)">
    <path d="M4 89l53-6 32 3 20-2 19 6-72 5-41-3m137 0 23-7 32 1m-55 12 45-5m-169 7h50"/>
    {rest?<><path fill="var(--bear)" d="M24 82C13 53 59 33 88 56l15 5q11-11 17 2l14 8 9 1q6 12-12 12H52Z"/>
      <path d="M24 78l27-13-7 11 21 6h24l-15-7 7-14 17 19 19 4M107 72l8 10m6-9q4 3 6-1m12 3 5 1"/>
      <path d="M151 80V29h34l13 13v38zm34-51v13h13m-37 9h27m-27 8h27m-27 8h19"/></>:<>
      <path fill="var(--bear)" d="M25 85l8-23q-5-25 33-25l29-4 14-6q1-9 8-4l12 2 12 1q0 10-17 12l-21 20-4 21 7 5H87l-2-23-28 4-12-9-5 22 7 7Z"/>
      <path d="M36 52l11 5m24-15 14 19m11-22 16-6m11-4 3 1m11-3h4"/>
    </>}
  </svg>
}
