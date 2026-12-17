import { Children, useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'

export default function CodeTabs({ tabs, children }: { tabs: string[]; children: ReactNode }) {
  const [active, setActive] = useState(0)
  const groupId = useId()
  const buttons = useRef<Array<HTMLButtonElement | null>>([])
  const panels = Children.toArray(children)

  if (!tabs.length || tabs.length !== panels.length) {
    throw new Error('Each code tab must have a corresponding code panel.')
  }

  function onTabKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index
    switch (event.key) {
      case 'ArrowLeft':
        next = (index + tabs.length - 1) % tabs.length
        break
      case 'ArrowRight':
        next = (index + 1) % tabs.length
        break
      case 'Home':
        next = 0
        break
      case 'End':
        next = tabs.length - 1
        break
      default:
        return
    }
    event.preventDefault()
    setActive(next)
    buttons.current[next]?.focus()
  }

  return (
    <div className="code-tabs">
      <div className="sim-controls" role="tablist" aria-label="Source files">
        {tabs.map((label, index) => (
          <button
            key={label}
            type="button"
            ref={node => { buttons.current[index] = node }}
            role="tab"
            id={`${groupId}-tab-${index}`}
            aria-controls={`${groupId}-panel-${index}`}
            aria-selected={active === index}
            tabIndex={active === index ? 0 : -1}
            className={`button${active === index ? ' selected' : ''}`}
            onClick={() => setActive(index)}
            onKeyDown={event => onTabKey(event, index)}
          >
            {label}
          </button>
        ))}
      </div>
      {panels.map((panel, index) => (
        <div
          key={tabs[index]}
          id={`${groupId}-panel-${index}`}
          aria-labelledby={`${groupId}-tab-${index}`}
          role="tabpanel"
          tabIndex={0}
          hidden={active !== index}
        >
          {panel}
        </div>
      ))}
    </div>
  )
}
