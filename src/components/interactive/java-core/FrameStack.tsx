import { useEffect, useRef, useState } from 'react'
import { Layers3 } from 'lucide-react'

async function createStack(canvas:HTMLCanvasElement,initial:number,choose:(index:number)=>void) {
  const { Raycaster,Vector2,Scene, OrthographicCamera, WebGLRenderer, BoxGeometry, Mesh, MeshStandardMaterial, DirectionalLight, HemisphereLight, Group } = await import('three')
  if (!canvas.isConnected) return
  const context=canvas.getContext('webgl2',{alpha:true,antialias:true})
  if (!context) throw Error('WebGL unavailable')
  const renderer=new WebGLRenderer({canvas,context,alpha:true,antialias:true})
  renderer.setPixelRatio(Math.min(2,devicePixelRatio))
  const scene=new Scene()
  const camera=new OrthographicCamera(-3,3,3,-3,.1,40)
  camera.position.set(0,5.5,15)
  camera.lookAt(0,0,0)
  const stack=new Group()
  const light=new DirectionalLight(0xffffff,2.1)
  light.position.set(-3,7,5)
  scene.add(stack,light,new HemisphereLight(0xffffff,0xabcaff,1.6))
  const geometry=new BoxGeometry(3.5,.55,1.86)
  const base=new MeshStandardMaterial({color:0x4473cd})
  const current=new MeshStandardMaterial({color:0xffb02e})
  const frames=Array.from({length:4},()=>{
    const frame=new Mesh(geometry,base)
    stack.add(frame)
    return frame
  })
  const highlighted=new MeshStandardMaterial({color:0x22c7aa})
  const ray=new Raycaster()
  let selected=-1
  function pick(event:MouseEvent) {
    const rect=canvas.getBoundingClientRect()
    ray.setFromCamera(new Vector2((event.clientX-rect.left)*2/rect.width-1,1-(event.clientY-rect.top)*2/rect.height),camera)
    const [hit]=ray.intersectObjects(frames.slice(0,depth),false)
    if(hit) choose(frames.indexOf(hit.object as typeof frames[number]))
  }
  canvas.addEventListener('click',pick)
  let depth=initial, from=initial, angle=-.49, gap=1, start=0, tick=0
  const motion=matchMedia('(prefers-reduced-motion: reduce)')
  function render(now:number){
    const fraction=motion.matches?1:Math.max(0,Math.min(1,(now-start)/440))
    const progress=1-(1-fraction)**3
    stack.rotation.y=angle
    frames.forEach((frame,i)=>{
      const target=i<depth
      const amount=i<Math.min(depth,from)?1:i>=Math.max(depth,from)?0:target?progress:1-progress
      frame.visible=amount>.01
      frame.material=i===depth-1?current:i===selected?highlighted:base
      frame.position.set(0,-1.52+i*gap+(1-amount)*.88,0)
      frame.scale.set(1,amount,1)
    })
    renderer.render(scene,camera)
    if (fraction<1) tick=requestAnimationFrame(render)
  }
  function redraw(){cancelAnimationFrame(tick);render(performance.now())}
  const resize=new ResizeObserver(()=>{renderer.setSize(canvas.clientWidth,canvas.clientHeight,false);redraw()})
  resize.observe(canvas)
  return {
    update(count:number,rotation:number,spacing:number,focus:number){
      selected=focus
      if(depth!==count){from=depth;depth=count;start=performance.now()}
      angle=rotation*Math.PI/180
      gap=spacing/100
      redraw()
    },
    dispose(){
      canvas.removeEventListener('click',pick)
      highlighted.dispose()
      resize.disconnect()
      cancelAnimationFrame(tick)
      geometry.dispose()
      base.dispose()
      current.dispose()
      renderer.dispose()
    },
  }
}

type SceneHandle=Awaited<ReturnType<typeof createStack>>
function StackView({frames}:{frames:string[]}){
  const depth=frames.length
  const [selected,choose]=useState(-1)
  const active=selected<0||selected>=depth?depth-1:selected
  const canvas=useRef<HTMLCanvasElement>(null)
  const initial=useRef(depth)
  const [turn,rotate]=useState(-28)
  const [gap,spread]=useState(97)
  const [view,setView]=useState<SceneHandle>()
  const [failed,fail]=useState(false)
  useEffect(()=>{
    const node=canvas.current!
    let closed=false
    let stack:SceneHandle
    const lost=()=>fail(true)
    node.addEventListener('webglcontextlost',lost)
    createStack(node,initial.current,choose).then(v=>{
      if(closed) v?.dispose()
      else {stack=v;setView(v)}
    }).catch(lost)
    return ()=>{closed=true;node.removeEventListener('webglcontextlost',lost);stack?.dispose()}
  },[])
  useEffect(()=>view?.update(depth,turn,gap,active),[depth,turn,gap,active,view])
  if(failed) return <p>3D rendering is unavailable. The list below shows the same frames in order.</p>
  return <div className="frame-scene">
    <canvas ref={canvas} aria-hidden="true"/>
    <div>
      <strong>{depth} active {depth===1?'frame':'frames'}</strong>
      <p>{depth?'Gold marks the current call. Select a layer to inspect its frame.':'The application frames have returned. The console output remains.'}</p>
      {depth>0 && <div className="frame-picker">
        <label>Inspect frame<select value={active} onChange={e=>choose(+e.target.value)}>
          {frames.map((label,i)=><option key={i} value={i}>{label.split(' · ')[0]}</option>)}
        </select></label>
        <small aria-live="polite">{frames[active]} · {active===depth-1?'current call':'waiting for '+frames[active+1].split(' · ')[0]}</small>
      </div>}
      <label>Rotate stack<input type="range" min="-65" max="65" value={turn} onChange={e=>rotate(+e.target.value)}/></label>
      <label>Frame spacing<input type="range" min="60" max="102" value={gap} onChange={e=>spread(+e.target.value)}/></label>
    </div>
  </div>
}

export function FrameStack({frames}:{frames:string[]}) {
  const [visible,show]=useState(false)
  return <>
    <button className="button" type="button" aria-expanded={visible} onClick={()=>show(!visible)}>
      <Layers3 size={15}/>{visible?'Hide 3D stack':'Inspect stack in 3D'}
    </button>
    {visible && <StackView frames={frames}/>}
  </>
}
