import { useContext, useEffect, type RefObject } from 'react'
import { MotionPaused } from '../home/motion'

// Observe the rendered result, so a manual step, reset and replay highlight
// the very same changes. Never start a second clock for a Java simulation.
const result = [
  'td', 'dd', 'output', 'li', '.lab-log', '.lab-status', '.lab-panel pre',
  '.console pre', '.sim-stage pre', 'pre.sim-stage', '.jn-console', '.jn-trace-code pre',
  '.jn-stage', '.java-loop-track > *', '.java-sort-bars > *', '.java-array-cells > *',
  '.garage-objects > div', '.garage-track > *', '.assembly > div', '.garage-trace',
  '[role=status]', '[aria-live=polite]:not(dl,ol,ul)', '[data-active]', '[aria-current=step]',
].join(',')

export function useLabMotion(page:RefObject<HTMLElement|null>, topicId:string) {
  const paused = useContext(MotionPaused)
  useEffect(()=>{
    const root=page.current
    if(!root || paused || !Element.prototype.animate) return
    // Start the diagram when the reader reaches it, including examples in closed sections.
    const figures = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.replace('awaiting-view', 'in-view')
        figures.unobserve(entry.target)
      }
    }, { rootMargin: '0px 0px -6% 0px' })
    const examples = root.querySelectorAll('.article .inspect, .article .ex-display')
    examples.forEach(el => {
      if (el.classList.contains('in-view')) return
      el.classList.add('awaiting-view')
      figures.observe(el)
    })
    const running=new Map<Element, Animation>()
    function stop() {
      running.forEach(animation=>animation.cancel())
      running.clear()
    }
    const changes=new MutationObserver(records=>{
      if(document.hidden) return
      const changed=new Set<HTMLElement>()
      for(const record of records) {
        const element=record.target instanceof Element ? record.target : record.target.parentElement
        if(!element?.closest('.sim,.advanced-lab,.garage-lab') || element.closest('button,label,select,.flow,.inspect,.java-oop-graph,.frame-scene')) continue
        const added=record.addedNodes[0]
        const target=(added instanceof Element && added.matches('li,tr') ? added : element.closest(result))
        if(!(target instanceof HTMLElement) || !target.isConnected || target.matches('button,select,input') || target.querySelector('button,input,select,textarea')) continue
        // Purpose-built diagrams move the actual values. A second flash would mask the movement.
        if(root.dataset.volume==='core-java' && (target.closest('.lesson-trace,.shift-slots,.builder-storage,.race-steps,.stream-history,.ex-display,.java-sort-bars') || target.matches('.jn-stage,.sim-stage:has(dd)'))) continue
        if(root.dataset.volume==='advanced-java' && target.closest('.lab-log,.pool-queue,.fetch-map,.url-parts,.ex-display')) continue
        changed.add(target)
        if(changed.size>=12) break
      }
      for(const element of changed) {
        if(!element.getClientRects().length) continue
        running.get(element)?.cancel()
        const animation=element.animate([
          {boxShadow:'inset 3px 0 var(--accent), inset 0 0 0 100vmax color-mix(in srgb,var(--accent) 17%,transparent)'},
          {boxShadow:'inset 0 0 transparent, inset 0 0 0 100vmax transparent'}
        ],{duration:740,easing:'ease-out'})
        running.set(element,animation)
        animation.onfinish=()=>running.delete(element)
      }
    })
    changes.observe(root,{subtree:true,childList:true,characterData:true,attributes:true,
      attributeFilter:['data-active','data-state','aria-current','data-selected','data-running','data-status']})
    return ()=>{
      figures.disconnect()
      examples.forEach(el => el.classList.remove('awaiting-view'))
      changes.disconnect()
      stop()
    }
  },[page, paused, topicId])
}
