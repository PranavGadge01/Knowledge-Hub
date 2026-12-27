import { X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { SearchBox } from './SearchBox'

export default function SearchDialog({ close }: { close: () => void }) {
  const [query, setQuery] = useState('')
  const dialog = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const element = dialog.current
    if (!element) return
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null
    element.showModal()
    element.querySelector('input')?.focus()
    return () => {
      element.close()
      if (previousFocus?.isConnected) previousFocus.focus({ preventScroll: true })
    }
  }, [])

  return <dialog ref={dialog} className="search-dialog surface" aria-labelledby="search-dialog-title" aria-describedby="search-hint"
    onKeyDown={event=>{if(event.key==='Escape'){event.preventDefault();event.stopPropagation();close()}}}
    onCancel={event => { event.preventDefault(); close() }}
    onClick={event => { if (event.target === event.currentTarget) close() }}>
    <div className="search-dialog-content">
      <header className="search-dialog-header">
        <h2 id="search-dialog-title">Search the library</h2>
        <button type="button" className="icon-button" aria-label="Close search" onClick={close}><X size={19} /></button>
      </header>
      <span id="search-hint" className="sr-only">Type two or more characters to search. Use arrows to move and Enter to open.</span>
      <SearchBox query={query} change={setQuery} close={close} modal />
    </div>
  </dialog>
}
