import { QuietBear } from '../components/layout/Illustrations'
import { Component, Suspense, lazy, type ReactNode } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import { Layout } from '../components/layout/Layout'
import { LibraryHome } from '../pages/LibraryHome'
import { usePageTitle } from './usePageTitle'

const SubjectPage = lazy(() => import('../pages/SubjectPage'))
const Roadmap = lazy(() => import('../pages/Roadmap'))
const Guide = lazy(() => import('../pages/Guide'))
const ChapterPage = lazy(() => import('../pages/ChapterPage'))
const ProgressPage = lazy(() => import('../pages/ProgressPage'))
const Bookmarks = lazy(() => import('../pages/Bookmarks'))
const SearchPage = lazy(() => import('../pages/SearchPage'))

class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() {
    return this.state.failed ? <section className="page surface empty">
      <h1>This page could not be loaded</h1><p>Check your connection, then reload this page to retry.</p>
      <button className="button" onClick={() => location.reload()}>Reload page</button>
    </section> : this.props.children
  }
}

export function NotFound() {
  return <div className="page"><div className="empty surface">
    <QuietBear/><h1>This page isn’t in the handbook</h1><p>Browse the library for available notes and upcoming chapters.</p>
    <Link className="button primary" to="/library">Open library</Link><Link className="button" to="/library/java/roadmap">Roadmap</Link>
  </div></div>
}

function RouteContent() {
  const { pathname } = useLocation()
  return <ErrorBoundary key={pathname}><Suspense fallback={<div className="page loading" role="status"><span className="sr-only">Loading notes…</span></div>}>
    <Routes>
      <Route index element={<LibraryHome />} />
      <Route path="library" element={<LibraryHome catalog />} />
      <Route path="library/:subject" element={<SubjectPage />} />
      <Route path="library/:subject/roadmap" element={<Roadmap />} />
      <Route path="library/:subject/handbook-guide" element={<Guide />} />
      <Route path="library/:subject/:volume/:slug" element={<ChapterPage />} />
      <Route path="bookmarks" element={<Bookmarks />} />
      <Route path="progress" element={<ProgressPage />} />
      <Route path="search" element={<SearchPage />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  </Suspense></ErrorBoundary>
}

export function App() {
  usePageTitle()
  return <Layout><RouteContent /></Layout>
}
