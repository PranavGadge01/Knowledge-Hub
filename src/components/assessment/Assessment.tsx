import { useState } from 'react'
import { Check, ClipboardCheck, RotateCcw } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Assessment, Assignment, Question } from '../../content/types'
import { useProgress } from '../../progress/context'
import { Article } from '../content/Article'
import { scoreQuiz, type Answers } from './scoring'
import type { MDXContent } from 'mdx/types'

function Quiz({ questions, chapterId }: { questions: Question[]; chapterId: string }) {
  const { saveAttempt, data } = useProgress()
  const [answers, setAnswers] = useState<Answers>({})
  const [submitted, setSubmitted] = useState(false)
  const [mistakesOnly, setMistakesOnly] = useState(false)
  const result = scoreQuiz(questions, answers)
  const latest = data.attempts.find(attempt => attempt.chapterId === chapterId)
  return <section className="assessment-card" aria-labelledby="quiz">
    <header><span className="tile-icon"><ClipboardCheck size={20} /></span><div><h3 id="quiz">Chapter quiz</h3><p>Choose one answer per question. Submit to see your score and explanations.</p></div></header>
    <div className="quiz-summary"><strong>{result.answered} / {result.total} answered</strong>{latest && <span>Latest saved score {latest.score}/{latest.total}</span>}</div>
    <progress className="meter" value={result.answered} max={result.total} aria-label="Questions answered" />
    <nav className="quiz-map" aria-label="Jump to a quiz question">
      {result.rows.map((row,i)=>{
        if (mistakesOnly && row.correct) return null
        const state = submitted ? (row.correct ? 'correct' : 'incorrect') : row.choice === null ? 'unanswered' : 'answered'
        return <button key={row.id} type="button" data-state={state}
          aria-label={'Question '+(i+1)+', '+state} title={'Question '+(i+1)+', '+state}
          onClick={()=>{
            const question = document.getElementById('quiz-'+row.id)
            question?.scrollIntoView({block:'start'})
            question?.querySelector('legend')?.focus({preventScroll:true})
          }}>{i+1}</button>
      })}
    </nav>
    {submitted && <div className="quiz-feedback" role="status"><strong>Score {result.score} / {result.total}</strong><span>Attempt saved in this browser.</span>
      {result.score < result.total && <label className="inline-check"><input type="checkbox" checked={mistakesOnly} onChange={event => setMistakesOnly(event.target.checked)} /> Review incorrect answers</label>}
    </div>}
    <form onSubmit={event => {
      event.preventDefault()
      if (submitted || result.answered !== result.total) return
      setSubmitted(true)
      saveAttempt({ chapterId, score: result.score, total: result.total, at: Date.now() })
      requestAnimationFrame(() => document.getElementById('quiz')?.scrollIntoView())
    }}>
      {questions.map((question, i) => (!mistakesOnly || !result.rows[i].correct) && <fieldset key={question.id} id={`quiz-${question.id}`} disabled={submitted}>
        <legend tabIndex={-1}>{i + 1}. {question.question}</legend>
        {question.options.map((option, index) => <label key={option} className={`quiz-option ${submitted && index === question.correct ? 'correct' : ''} ${submitted && answers[question.id] === index && index !== question.correct ? 'incorrect' : ''}`}>
          <input type="radio" name={`quiz-${chapterId}-${question.id}`} checked={answers[question.id] === index} onChange={() => setAnswers(previous => ({ ...previous, [question.id]: index }))} /> {option}
        </label>)}
        {submitted && <p className="answer-explanation"><strong>{result.rows[i].correct ? 'Correct. ' : 'Correct answer. '}</strong>{!result.rows[i].correct && <>{question.options[question.correct]}. </>}{question.explanation}
          {question.sectionAnchor && <> <Link to={{ search: '', hash: '#' + question.sectionAnchor }}>Review the related concept</Link></>}
        </p>}
      </fieldset>)}
      {!submitted ? <button type="submit" className="button primary" disabled={result.answered !== result.total}>Submit quiz</button> :
        <button type="button" className="button" onClick={() => { setAnswers({}); setMistakesOnly(false); setSubmitted(false); document.getElementById('quiz')?.scrollIntoView() }}><RotateCcw size={16} /> Retry quiz</button>}
    </form>
  </section>
}

function AssignmentList({ items, prefix }: { items: Assignment[]; prefix: string }) {
  const { data, toggle } = useProgress()
  if (!items.length) return null
  return <ul className="assignment-list">{items.map(item => <li id={'assignment-' + item.id} key={item.id}>
    <label><input type="checkbox" checked={data.assignments.includes(prefix + item.id)} onChange={() => toggle('assignments', prefix + item.id)} /><span><strong>{item.title}</strong><small>{item.description}</small></span></label>
  </li>)}</ul>
}

const difficultyGroups = ['Beginner', 'Intermediate', 'Advanced'].map(title => ({ id: title, title }))
const assignmentGroup = (item: Assignment) => item.group ?? item.difficulty

export function ChapterAssessment({ assessment, chapterId, ChallengeContent }: { assessment: Assessment; chapterId: string; ChallengeContent?: MDXContent }) {
  const { data, toggle } = useProgress()
  const prefix = `${chapterId}:`
  const completed = assessment.assignments.filter(item => data.assignments.includes(prefix + item.id)).length
  const groups = assessment.assignmentGroups ?? difficultyGroups
  const grouped = assessment.assignments.some(item => groups.some(group => group.id === assignmentGroup(item)))
  return <div className="assessment">
    {assessment.quiz.length > 0 && <Quiz questions={assessment.quiz} chapterId={chapterId} />}
    {assessment.interview.length > 0 && <section className="assessment-card" aria-labelledby="interview">
      <h3 id="interview">Interview questions</h3><p>Try answering aloud, then expand each question to compare your answer with the suggested response.</p>
      <div className="interview-list">{assessment.interview.map((item, index) => <details id={`interview-${item.id}`} key={item.id}>
        <summary>{index + 1}. {item.question}{data.interviews.includes(prefix + item.id) && <Check size={17} aria-label="Revised" />}</summary>
        <div>
          <p>{item.answer}</p>
          {item.whyAsked && <p className="interview-coaching"><strong>Why interviewers ask</strong> {item.whyAsked}</p>}
          {item.followUps?.length && <div className="interview-coaching"><strong>Follow-up questions</strong><ul>{item.followUps.map(followUp => <li key={followUp}>{followUp}</li>)}</ul></div>}
          {item.sectionAnchor && <p><Link to={{ search: '', hash: '#' + item.sectionAnchor }}>Review the related concept</Link></p>}
          <label className="inline-check"><input type="checkbox" checked={data.interviews.includes(prefix + item.id)} onChange={() => toggle('interviews', prefix + item.id)} /> Mark as revised</label>
        </div>
      </details>)}</div>
    </section>}
    {ChallengeContent && <section className="assessment-card" aria-labelledby="challenges">
      <h3 id="challenges">Predict the output</h3>
      <Article Content={ChallengeContent} />
    </section>}
    {assessment.assignments.length > 0 && <section className="assessment-card" aria-labelledby="assignments">
      <h3 id="assignments">Practical assignments</h3><p>{completed} / {assessment.assignments.length} completed</p>
      {grouped && <>
        <p>{assessment.assignmentInstruction ?? 'Complete these programs independently. Avoid directly copying the implementation from the notes unless you are stuck.'}</p>
        <progress className="meter" value={completed} max={assessment.assignments.length} aria-label="Overall assignment progress" />
        {groups.map(({ id, title }) => {
          const group = assessment.assignments.filter(item => assignmentGroup(item) === id)
          if (!group.length) return null
          const done = group.filter(item => data.assignments.includes(prefix + item.id)).length
          return <div className="assignment-group" key={id}>
            <h4>{title}</h4>
            <p>{done} / {group.length} completed</p>
            <progress className="meter" value={done} max={group.length} aria-label={title + ' assignment progress'} />
            <AssignmentList items={group} prefix={prefix} />
          </div>
        })}
      </>}
      <AssignmentList items={grouped ? assessment.assignments.filter(item => !groups.some(group => group.id === assignmentGroup(item))) : assessment.assignments} prefix={prefix} />
    </section>}
  </div>
}
