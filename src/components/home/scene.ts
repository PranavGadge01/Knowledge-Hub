import { starStroke } from './field'

export function mountScene(intro: HTMLElement, paused: boolean) {
  const star = intro.querySelector<HTMLButtonElement>('#star')!
  const trace = document.getElementById('trace')!
  const signature = intro.querySelector<HTMLElement>('.signature')!
  const stroke = starStroke(signature)
  const controller = new AbortController()
  const { signal } = controller
  let frame = 0
  function settle() {
    cancelAnimationFrame(frame)
    stroke.finish()
    signature.dataset.playing = 'false'
  }
  function play() {
    cancelAnimationFrame(frame)
    const start = performance.now()
    signature.dataset.playing = 'true'
    const tick = (now: number) => {
      const elapsed = Math.max(0, now-start)
      if (elapsed >= 1980) return settle()
      stroke.draw(elapsed)
      frame = requestAnimationFrame(tick)
    }
    tick(start)
  }
  stroke.measure()
  const observer = new ResizeObserver(stroke.measure)
  observer.observe(signature)
  if (!paused && window.scrollY < 30 && (!location.hash || location.hash === '#home')) play()
  else settle()
  document.getElementById('replay-intro')?.addEventListener('click', () => {
    if (paused) return
    window.scrollTo(0, 0)
    play()
  }, { signal })

  function jump() {
    settle()
    trace.focus({ preventScroll: true })
    trace.scrollIntoView({ block: 'start' })
  }
  intro.querySelector('.cue')!.addEventListener('click', jump, { signal })
  star.addEventListener('focus', settle, { signal })

  let drag: { id: number; y: number; top: number } | undefined
  let suppress = false
  star.addEventListener('pointerdown', event => {
    if (event.button !== 0 || !event.isPrimary) return
    settle()
    suppress = false
    star.setPointerCapture(event.pointerId)
    drag = { id: event.pointerId, y: event.clientY, top: scrollY }
  }, { signal })
  star.addEventListener('pointermove', event => {
    if (!drag || drag.id !== event.pointerId) return
    const pull = event.clientY - drag.y
    if (Math.abs(pull) <= 5) return
    suppress = true
    window.scrollTo(0, drag.top + Math.max(0, pull) * 2.2)
  }, { signal })
  star.addEventListener('pointerup', event => {
    if (!drag || drag.id !== event.pointerId) return
    if (suppress) {
      if (event.clientY - drag.y > 35) jump()
      else window.scrollTo(0, drag.top)
    }
    drag = undefined
  }, { signal })
  star.addEventListener('lostpointercapture', () => { drag = undefined }, { signal })
  star.addEventListener('click', event => {
    if (!suppress || !event.detail) jump()
    suppress = false
  }, { signal })

  return () => {
    settle()
    observer.disconnect()
    controller.abort()
  }
}
