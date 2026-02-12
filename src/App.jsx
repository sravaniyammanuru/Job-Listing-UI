import { useState, useMemo } from 'react'
import { jobs } from './data/jobs'
import JobCard from './components/JobCard'
import Filters from './components/Filters'
import './App.css'

const LOCATIONS = [...new Set(jobs.map(j => j.location))].sort()

function App() {
  const [search, setSearch] = useState('')
  const [location, setLocation] = useState('All')
  const [type, setType] = useState('All')
  const [sort, setSort] = useState('')

  const filtered = useMemo(() => {
    let list = jobs.filter(job => {
      const matchSearch = job.title.toLowerCase().includes(search.toLowerCase())
      const matchLocation = location === 'All' || job.location === location
      const matchType = type === 'All' || job.type === type
      return matchSearch && matchLocation && matchType
    })
    if (sort === 'asc') list = [...list].sort((a, b) => a.title.localeCompare(b.title))
    if (sort === 'desc') list = [...list].sort((a, b) => b.title.localeCompare(a.title))
    return list
  }, [search, location, type, sort])

  return (
    <div className="app">
      <header className="header">
        <h1>Job Listings</h1>
        <p className="tagline">Find your next opportunity</p>
      </header>
      <main className="main">
        <Filters
          search={search}
          onSearch={setSearch}
          location={location}
          onLocation={setLocation}
          type={type}
          onType={setType}
          sort={sort}
          onSort={setSort}
          locations={LOCATIONS}
        />
        <section className="jobs">
          <p className="count">{filtered.length} job{filtered.length !== 1 ? 's' : ''} found</p>
          <div className="grid">
            {filtered.length ? (
              filtered.map(job => (
                <JobCard key={job.id} job={job} search={search} />
              ))
            ) : (
              <p className="empty">No jobs match your filters.</p>
            )}
          </div>
        </section>
      </main>
      <footer className="footer">
        <p>Job Board · React + Vite</p>
      </footer>
    </div>
  )
}

export default App
