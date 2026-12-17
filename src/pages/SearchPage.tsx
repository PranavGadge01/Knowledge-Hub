import { useSearchParams } from 'react-router-dom'
import { usePageTitle } from '../app/usePageTitle'
import { Breadcrumbs } from '../components/layout/Layout'
import { SearchBox } from '../components/search/SearchBox'

export default function SearchPage() {
  const [params, setParams] = useSearchParams()
  usePageTitle('Search')
  const query = (params.get('q') ?? '').slice(0, 160)
  return <div className="page search-page">
    <Breadcrumbs items={[{ label: 'Search' }]} />
    <header className="search-page-header">
      <h1>Search</h1>
      <p>Find a section, code identifier, or assessment across the library.</p>
    </header>
    <section className="surface search-page-content" aria-label="Library search">
      <SearchBox query={query} change={next => setParams(next ? { q: next } : {}, { replace: true })} />
    </section>
  </div>
}
