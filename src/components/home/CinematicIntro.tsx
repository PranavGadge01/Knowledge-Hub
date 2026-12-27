import { useContext, useLayoutEffect, useRef } from 'react'
import { ArrowRight, BookOpen, Play } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Nova } from './JavaTrace'
import { MotionPaused } from './motion'
import { mountScene } from './scene'

type ReadingLink = {
  target: string
  action: string
  title?: string
  detail?: { number: string; title: string }
}

export function CinematicIntro({ target, action, title, detail }: ReadingLink) {
  const ref = useRef<HTMLElement>(null)
  const paused = useContext(MotionPaused)
  useLayoutEffect(() => mountScene(ref.current!, paused), [paused])
  useLayoutEffect(() => {
    const hash = location.hash
    if (hash === '#trace' || hash === '#library') document.querySelector(hash)?.scrollIntoView()
  }, [])

  return (
    <section id="intro" ref={ref} aria-label="Javerium">
      <div className="signature">
        <h1 aria-label="Javerium">Javer<span className="letter">ı</span>um</h1>
        <canvas id="wave" aria-hidden="true" />
        <canvas id="dust" aria-hidden="true" />
        <button id="star" aria-label="Drag down or press to trace Java execution">
          <span><Nova /></span>
        </button>
      </div>
      <div className="tagline">
        <p>Learn Java from the JVM up.</p>
        <div className="actions">
          <Link className="btn primary" to={target}>
            {action}<ArrowRight size={17} aria-hidden="true"/>
          </Link>
          <a className="btn secondary" href="#library">
            <BookOpen size={17} aria-hidden="true"/> Browse library
          </a>
        </div>
        {title && (
          <div className="resume-summary">
            <strong>{title}</strong>
            {detail && <span>{detail.number} {detail.title}</span>}
          </div>
        )}
        <button className="cue" aria-controls="trace">
          <Play size={14} aria-hidden="true"/> Run a Java example
        </button>
      </div>
    </section>
  )
}
