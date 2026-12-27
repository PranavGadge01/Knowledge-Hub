import { useEffect, type RefObject } from 'react'

// A reader-controlled place marker on the original highlighted source.
// Leave text selection, clipboard content and native scrolling alone.
export function useCodeReading(page:RefObject<HTMLElement|null>, key:string) {
  useEffect(()=>{
    const root=page.current
    if(!root || !['core-java','advanced-java','spring-framework-and-boot'].includes(root.dataset.volume??'')) return
    const hint='Click a line or press Enter to mark it. Use ↑ or ↓ to move and Escape to clear.'
    const blocks=root.querySelectorAll<HTMLElement>('.lesson-code .code-scroll:has(code.language-java > .line:nth-child(2))')
    const cleanup: Array<()=>void>=[]
    for(const block of blocks){
      const lines=Array.from(block.querySelectorAll<HTMLElement>('code.language-java > .line'))
      const numbers=block.querySelectorAll<HTMLElement>('.line-numbers > span')
      let current=-1
      function mark(i:number) {
        lines[current]?.removeAttribute('data-marked')
        numbers[current]?.removeAttribute('data-marked')
        current=i
        lines[i]?.setAttribute('data-marked','')
        numbers[i]?.setAttribute('data-marked','')
        block.setAttribute('aria-description',i<0?hint:'Line '+(i+1)+'. '+lines[i].textContent+'. '+hint)
      }
      function click(e:MouseEvent) {
        if(!(e.target instanceof Element) || !window.getSelection()?.isCollapsed || e.detail>1) return
        const line=e.target.closest<HTMLElement>('.line, .line-numbers > span')
        if(!line) return
        const i=line.matches('.line')?lines.indexOf(line):Array.from(numbers).indexOf(line)
        if(i>=0 && i<lines.length) mark(i===current?-1:i)
      }
      function move(e:KeyboardEvent) {
        if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey) return
        if(e.key==='Enter') mark(current<0?0:-1)
        else if(current<0) return
        else if(e.key==='Escape') mark(-1)
        else if(e.key==='ArrowUp'||e.key==='ArrowDown'){
          mark(Math.min(lines.length-1,Math.max(0,current+(e.key==='ArrowDown'?1:-1))))
          const bounds=block.getBoundingClientRect()
          const line=lines[current].getBoundingClientRect()
          if(line.top<bounds.top) block.scrollTop+=line.top-bounds.top-10
          else if(line.bottom>bounds.bottom) block.scrollTop+=line.bottom-bounds.bottom+10
        }else return
        e.preventDefault()
      }
      const gutter=block.querySelector<HTMLElement>('.line-numbers')
      if(gutter) gutter.title=hint
      block.setAttribute('aria-description',hint)
      block.addEventListener('click',click)
      block.addEventListener('keydown',move)
      cleanup.push(()=>{
        mark(-1)
        block.removeAttribute('aria-description')
        gutter?.removeAttribute('title')
        block.removeEventListener('click',click)
        block.removeEventListener('keydown',move)
      })
    }
    return ()=>cleanup.forEach(remove=>remove())
  },[page,key])
}
