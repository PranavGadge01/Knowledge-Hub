import { useId } from 'react'

function Spark({x,y,r,fill='var(--star)'}:{x:number; y:number; r:number; fill?:string}) {
  return <path fill={fill} stroke="none" transform={`translate(${x} ${y}) scale(${r/16})`} d="M0-16Q2-2 16 0Q2 2 0 16Q-2 2-16 0Q-2-2 0-16Z"/>
}

function Pine({x,y,scale=1}:{x:number; y:number; scale?:number}) {
  return <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <path fill="#11369c" d="M-4 0v-30h8V0Z"/>
    <path fill="#1144cc" d="M0-114-22-68l10-1-19 32 14-2-23 29Q0-1 40-10L17-39l14 2-19-32 10 1Z"/>
    <path fill="#0c2d86" d="M0-114v108l40-4-23-29 14 2-19-32 10 1Z"/>
    <path fill="#d9eeff" d="m0-114-18 37 14-7 6 5 4-6 11 6ZM-12-68l-13 22 15-5 8 4 7-5 15 5-9-17-8 3-9-4Z"/>
  </g>
}

export function PolarArt() {
  const sky = useId()
  return <svg className="polar-art" viewBox="0 0 560 346" aria-hidden="true" strokeLinejoin="round" strokeLinecap="round">
    <defs>
      <linearGradient id={sky} x1="0" y1="0" x2="0" y2="1">
        <stop stopColor="#0c47f4"/><stop offset=".6" stopColor="#236aff"/><stop offset="1" stopColor="#86c8ff"/>
      </linearGradient>
    </defs>
    {/* A sky with the same arched silhouette as the Javerium mark. */}
    <path d="M113 283V176a168 168 0 0 1 336 0v107Z" fill={`url(#${sky})`}/>
    <g fill="white">
      {[[137,150,2],[163,117,1.7],[239,57,1.6],[257,109,1.4],[201,101,2.3],[294,31,1.8],[387,96,2],[426,150,1.5],[404,136,1],[365,64,1],[321,171,1.9],[363,130,1.4],[172,154,1.3],[281,74,1.2]].map(([x,y,r])=>
        <circle key={x} cx={x} cy={y} r={r}/>)}
    </g>
    <Spark x={216} y={78} r={10} fill="white"/><Spark x={390} y={117} r={7} fill="white"/>
    <Spark x={332} y={76} r={33}/>
    <Spark x={96} y={91} r={11}/><Spark x={460} y={75} r={7} fill="var(--accent)"/>
    <path d="M63 234 140 141l52 45 63-43 55 54 77-70 101 116Z" fill="#8ebdff"/>
    <path d="m63 234 77-93 5 36 39 55Zm249-35 75-72-13 42 11 53Z" fill="#578eff"/>
    <path d="m103 186 37-45 40 35-21-8-7 10-11-13-16 19-3-10Zm249-26 35-33 44 50-27-14-2 6-21-21-18 18 2-8Z" fill="#eff8ff"/>
    <path d="M59 237q78-58 195-20t231-4l-1 60H59Z" fill="#d7eaff"/>
    <Pine x={92} y={267} scale={.83}/><Pine x={135} y={249} scale={.54}/>
    <Pine x={462} y={268} scale={1.09}/><Pine x={507} y={278} scale={.59}/>
    <path d="M33 285q1-13 35-14 16-25 61-17 24-23 61-17l214-3q45 6 52 24 32-5 47 13 36-2 38 17 1 16-56 17-22 17-84 18H152q-57 1-67-17-52-1-52-21Z" fill="#a3caff"/>
    <path d="M32 282q1-13 35-14 17-24 62-17 23-23 61-17l214-3q45 6 52 24 32-4 47 13 35-3 38 16 0 12-59 13-25 16-82 16H152q-53 0-64-15-55-1-56-16Z" fill="#e1f0ff"/>
    <path d="M32 282q1-13 35-14 17-24 62-17 24-23 61-17l214-3q45 6 52 24 32-4 47 13 33-3 38 16-71-13-134 5-144-7-252-4-97 9-123-3Z" fill="#fff"/>
    <ellipse cx="285" cy="287" rx="165" ry="12" fill="#b3d5ff"/>
    {/* Bear, scarf and forepaws. */}
    <path d="M155 279c-5-29 3-61 31-91-20-16-2-46 20-33q25-26 57-25c18 0 32-18 48-13 15 5 16 24 1 40-32 32-38 58-33 82l12 46H171q-15 0-16-6Z" fill="#fff"/>
    <path d="M192 181q-9-7-3-14t13-2Zm63 40q15-33 39-48-22 33-14 72l12 40h-71q21-25 34-64Z" fill="#d4e7ff"/>
    <path d="M243 157q17 6 22-11" fill="none" stroke="#080a16" strokeWidth="6"/>
    <ellipse cx="311" cy="121" rx="13.8" ry="11.2" fill="#080a16" transform="rotate(18 311 121)"/>
    <path d="M188 201q-22 15-57-2-17-9-30-3l-13 19q16-2 37 11 39 17 70-7Z" fill="#164fe8"/>
    <path d="M116 195 99 216m33-15-15 22" stroke="#8db7ff" strokeWidth="6"/>
    <path d="M179 193q45 21 102 9 12 3 9 21-1 6-7 8-68 13-117-14-6-7 3-20 4-6 10-4Z" fill="#0d39a7"/>
    <path d="M179 193q45 21 102 9 11 3 9 16-64 16-126-10 2-17 15-15Z" fill="#2565ff"/>
    <path d="M193 200l-9 23m23-19-8 24" stroke="#9bcaff" strokeWidth="5"/>
    <path d="M208 260q12-9 32 4 12 8 32 3 20-4 26 11-4 11-38 11-58-2-52-29Z" fill="#d3e8ff"/>
    <path d="M209 258q13-13 36 1 12 6 27 3 20-3 26 10 1 10-20 10h-43q-24-1-26-24Z" fill="white"/>
    <path d="M277 272q5 4 4 9m-14-8q4 3 4 8" fill="none" stroke="#90baff" strokeWidth="2.4"/>
    {/* Blue laptop and a pair of Java handbooks. */}
    <path d="M235 281h177l-7 11H245q-10 0-10-11Z" fill="#112c74"/>
    <path d="M281 285q-6 0-4-8l24-82q2-8 11-8h121q8 0 6 8l-23 81q-2 9-11 9Z" fill="#082578"/>
    <path d="M289 281q-5 0-4-6l23-80q2-8 10-8h119q8 0 6 8l-23 80q-2 6-10 6Z" fill="#2354d2"/>
    <path d="m309 195 119-1q7 0 5 7l-21 72H289Z" fill="#1945bd"/>
    <path d="m348 225-15 10 10 10m34-20 10 10-15 10m-5-27-16 34" stroke="#ecf5ff" strokeWidth="6.5" fill="none"/>
    <path d="M102 269h69a5 5 0 0 1 0 19h-69Z" fill="#1c4fd3"/>
    <path d="M102 273h65v11h-65Z" fill="#d8eaff"/>
    <path d="M162 249H91a5 5 0 0 0 0 20h71Z" fill="#ffbf32"/>
    <path d="M162 253H96v12h66Z" fill="#fff7de"/>
    <path d="M118 255h9v13l-4-3-5 3Z" fill="#174bd2"/>
    <path d="M89 317h-28m221 17h105m75-14h28M121 329h68" fill="none" stroke="var(--ice)" strokeWidth="3"/>
    <Spark x={511} y={201} r={9}/><Spark x={42} y={205} r={6} fill="var(--accent)"/>
  </svg>
}

// Each volume has its own landscape. Keep these silhouettes readable on small tabs.
function Lighthouse() {
  return <>
    <path fill="#ffce63" opacity=".52" d="m83 40-71 9 5-28Z"/>
    <path fill="#254aaf" d="m50 109 18-13 29-8 28 25H42Z"/>
    <path d="M69 101 79 50h22l9 51Z" fill="#f6fbff"/>
    <path d="m90 50 1 51h18l-8-51Z" fill="#bddcff"/>
    <path d="M74 76 76 64l28-6 2 12Zm-4 22 2-12 35-9 2 13Z" fill="#125dff"/>
    <path d="M72 47h36v6H72Z" fill="#112b7e"/>
    <path fill="#192f71" d="M78 48V32h24v16Z"/>
    <rect x="81" y="34" width="8" height="12" rx="1" fill="#ffcb48"/>
    <rect x="91" y="34" width="8" height="12" rx="1" fill="#ffedaa"/>
    <path d="M72 32 90 18l18 14Z" fill="#145aff"/>
    <path d="M89 18V9" stroke="#3661bb" strokeWidth="3"/>
    <path d="M84 102v-8a5 5 0 0 1 10 0v8Z" fill="#122969"/>
    <Pine x={43} y={109} scale={.32}/><Pine x={124} y={110} scale={.45}/>
    <path d="M21 113q18-14 36-8 25-10 59-3l22 13Z" fill="#f8fcff"/>
  </>
}

function Observatory() {
  return <>
    <Pine x={33} y={108} scale={.5}/><Pine x={153} y={109} scale={.36}/>
    <path d="M53 103V83a39 39 0 0 1 78 0v20Z" fill="#e4f3ff"/>
    <path d="M90 44c37 6 24 52 24 52h17V82q-2-37-41-38Z" fill="#77a6ff"/>
    <path d="M64 86Q69 37 99 47q-20 4-21 39Z" fill="#123590"/>
    <g transform="translate(79 67) rotate(-34)">
      <path d="M0-6h39V6H0Z" fill="#153880"/>
      <rect x="18" y="-12" width="47" height="24" rx="5" fill="#215aff"/>
      <rect x="50" y="-12" width="5" height="24" fill="#ffca4d"/>
      <rect x="62" y="-15" width="11" height="30" rx="3" fill="#142a72"/>
      <path d="M22-8h24" stroke="#b2deff" strokeWidth="3"/>
    </g>
    <rect x="46" y="83" width="92" height="28" rx="5" fill="#1a4ad7"/>
    <rect x="46" y="82" width="92" height="6" rx="3" fill="#9acfff"/>
    {[56,72,88,104,120].map(x=><rect key={x} x={x} y="94" width="9" height="10" rx="1" fill="#ffdb76"/>)}
    <path d="M21 111q19-17 53-3 36-8 61-3l24 9H22Z" fill="#f9fdff"/>
  </>
}

function Greenhouse() {
  return <>
    <Pine x={139} y={102} scale={.68}/><Pine x={28} y={113} scale={.39}/>
    <path d="M41 61 80 25l44 36v48H41Z" fill="#d4f5ff" stroke="#1850b3" strokeWidth="4"/>
    <path d="M44 65h77v41H44Z" fill="#85cdfc"/>
    <path d="M58 96V62l22-33 23 33v34M45 64h77" fill="none" stroke="#e0f2ff" strokeWidth="3"/>
    <path d="m33 62 47-41 51 41" fill="none" stroke="#2157dd" strokeWidth="9"/>
    <path d="m33 58 47-41 51 41" fill="none" stroke="#effaff" strokeWidth="5"/>
    <path d="M44 96h78v14H44Z" fill="#1648ca"/>
    <path d="M81 95Q79 66 50 69q2 22 31 26Zm1-13q-1-33 30-37-3 29-30 37Z" fill="#008772"/>
    <path d="M81 100V81l19-22M81 94 62 78" fill="none" stroke="#074f60" strokeWidth="3"/>
    <path d="M30 112q13-14 34-7t46 0q18-8 42 8Z" fill="#fff"/>
  </>
}

function Terminal() {
  return <>
    <Pine x={25} y={110} scale={.56}/><Pine x={153} y={113} scale={.34}/>
    <path d="M56 108h66l-17-7V83H73v18Z" fill="#678eff"/>
    <rect x="32" y="33" width="116" height="62" rx="7" fill="#1a54e6"/>
    <rect x="38" y="39" width="104" height="47" rx="4" fill="#102665"/>
    <path d="m54 54 13 9-13 10" stroke="#ffcb44" fill="none" strokeWidth="5"/>
    <path d="M78 73h25" stroke="#fff" strokeWidth="5"/>
    <path d="M33 33q8-7 35-5 17-7 41 1l27 4Z" fill="#eff8ff"/>
  </>
}

function Satellite() {
  return <g transform="translate(89 71) rotate(-23)">
    <rect x="-69" y="-4" width="138" height="8" fill="#778fee"/>
    {[-75,31].map(x=><g key={x} transform={`translate(${x} -18)`}>
      <rect width="44" height="36" rx="4" fill="#1541bb" stroke="#8bbaff" strokeWidth="2"/>
      <path d="M14 0v36M29 0v36M0 18h44" stroke="#8bbaff" strokeWidth="2"/>
    </g>)}
    <rect x="-20" y="-24" width="40" height="48" rx="7" fill="#ffbc34"/>
    <path d="M-20-12h40v24h-40Z" fill="#1649c6"/>
    <path d="M-20-29q20 24 40 0Z" fill="#243b89"/>
    <path d="M0-36v13" stroke="#458aff" strokeWidth="3"/>
    <circle cy="-37" r="4" fill="#ffbc34"/>
    <circle r="7" fill="#d7efff"/>
  </g>
}

function Rocket() {
  return <g transform="translate(90 60) rotate(27)">
    <path d="m-12 10-20 32 23-7h18l23 7-20-32Z" fill="#185bff"/>
    <path d="M-9 31Q-11 51 0 65 11 51 9 31Z" fill="#ffb82e"/>
    <path d="M-5 31Q-5 47 0 54 5 47 5 31Z" fill="#fff7cf"/>
    <path d="M0-52Q-27-22-14 30h28Q27-22 0-52Z" fill="#fff"/>
    <path d="M0-52Q10-23 4 30h10Q27-22 0-52Z" fill="#acd4ff"/>
    <path d="M-13-28Q-9-42 0-52 9-42 13-28Z" fill="#1958ee"/>
    <circle cy="-5" r="10" fill="#94d4ff" stroke="#1339a7" strokeWidth="5"/>
    <path d="M-13 29h26" stroke="#0d2e93" strokeWidth="6"/>
  </g>
}

const landscapes = [Lighthouse, Observatory, Greenhouse, Terminal, Satellite, Rocket]

export function VolumeArt({ index }: { index: number }) {
  const Landmark = landscapes[index] ?? Rocket
  return <svg className="volume-art" viewBox="0 0 180 140" aria-hidden="true" strokeLinejoin="round" strokeLinecap="round">
    <ellipse cx="90" cy="114" rx="82" ry="12" fill="#81b5fc"/>
    <path d="M7 113 46 63l36 34 44-43 47 59Z" fill="#93caff"/>
    <path d="m24 92 22-29 24 23-17-6-4 6-5-10-8 13Zm76-12 26-26 21 27-19-12-2 7-7-6Z" fill="#edfbff"/>
    <ellipse cx="90" cy="112" rx="82" ry="8" fill="#deefff"/>
    <Landmark/>
    <path d="M29 129h26m10 5h64m6-5h14" stroke="var(--ice)" strokeWidth="2.7"/>
    <Spark x={index===1 ? 47 : 146} y={24} r={10}/>
    <Spark x={index===1 ? 21 : 41} y={index===0 ? 13 : 37} r={5} fill="var(--accent)"/>
  </svg>
}
