function JobCard({ job, search }) {
  const highlight = (title) => {
    if (!search.trim()) return title
    const re = new RegExp(`(${search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi')
    return title.split(re).map((part, i) =>
      part.toLowerCase() === search.toLowerCase()
        ? <mark key={i} className="hl">{part}</mark>
        : <span key={i}>{part}</span>
    )
  }

  const badgeClass = job.type === 'Internship' ? 'badge badge-int' : 'badge badge-ft'

  return (
    <article className="card">
      <div className="card-icon">{job.company[0]}</div>
      <h3 className="card-title">{highlight(job.title)}</h3>
      <p className="card-meta">{job.company} · {job.location}</p>
      <span className={badgeClass}>{job.type}</span>
    </article>
  )
}

export default JobCard
