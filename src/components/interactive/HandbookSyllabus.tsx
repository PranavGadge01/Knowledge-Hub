import { useState } from 'react'
import './handbook-simulations.css'

const syllabus = [
  { period: 'Prerequisites', topic: 'Core Java and Java 8', status: 'To expand', chapters: '1–9' },
  { period: 'Week 1', topic: 'Introduction to Spring Boot', status: 'To expand', chapters: '14, 17' },
  { period: 'Week 2', topic: 'Spring Boot core concepts and AOP', status: 'To expand', chapters: '15–18' },
  { period: 'Week 3', topic: 'Spring Data Access', status: 'Good foundation', chapters: '19–22' },
  { period: 'Week 4', topic: 'Spring MVC and API building', status: 'To expand', chapters: '23–25' },
  { period: 'Week 5', topic: 'Spring Security', status: 'To add', chapters: '26' },
  { period: 'Week 6', topic: 'Microservices', status: 'To add', chapters: '27–29' },
  { period: 'Week 7', topic: 'Config Server and fault tolerance', status: 'To add', chapters: '30' },
  { period: 'Week 7', topic: 'Distributed tracing and monitoring', status: 'To add', chapters: '31' },
  { period: 'Week 8', topic: 'Message and event-driven architecture', status: 'To add', chapters: '32' },
  { period: 'Week 9', topic: 'Securing microservices', status: 'To add', chapters: '33' },
  { period: 'Week 10', topic: 'Docker', status: 'To add', chapters: '34' },
  { period: 'Week 11', topic: 'Kubernetes', status: 'To add', chapters: '35' },
  { period: 'Week 12', topic: 'CI/CD', status: 'To add', chapters: '35' },
  { period: 'Project', topic: 'Mini-projects and major project', status: 'To add', chapters: '36' },
]

const filters = ['All topics', 'Existing', 'New content'] as const

export default function HandbookSyllabus() {
  const [filter, setFilter] = useState<(typeof filters)[number]>('All topics')
  const rows = syllabus.filter(({ status }) => filter === 'All topics' || (filter === 'Existing' ? status !== 'To add' : status === 'To add'))

  return (
    <section className="guide-syllabus" aria-label="Original syllabus coverage tracker">
      <div className="sim-controls" role="group" aria-label="Syllabus coverage filter">
        {filters.map((label) => (
          <button key={label} type="button" onClick={() => setFilter(label)} className={`button${filter === label ? ' selected' : ''}`} aria-pressed={filter === label}>
            {label}
          </button>
        ))}
      </div>
      <div className="guide-table-scroll" tabIndex={0} aria-label="Syllabus coverage table">
        <table>
          <thead><tr><th scope="col">Original week</th><th scope="col">Topic</th><th scope="col">Source assessment</th><th scope="col">Chapters</th></tr></thead>
          <tbody>
            {rows.map(({ period, topic, status, chapters }) => (
              <tr key={topic}><th scope="row">{period}</th><td>{topic}</td><td>{status}</td><td>{chapters}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <small role="status">{rows.length} of {syllabus.length} topics shown</small>
    </section>
  )
}
