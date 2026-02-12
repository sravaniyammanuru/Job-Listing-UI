function Filters({ search, onSearch, location, onLocation, type, onType, sort, onSort, locations }) {
  return (
    <div className="filters">
      <div className="search-wrap">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.2-5.2m0 0a7.5 7.5 0 1 0-10.6-10.6 7.5 7.5 0 0 0 10.6 10.6Z" />
        </svg>
        <input
          type="text"
          placeholder="Search by title..."
          value={search}
          onChange={e => onSearch(e.target.value)}
          className="search-input"
        />
      </div>
      <div className="filter-row">
        <div className="field">
          <label>Location</label>
          <select value={location} onChange={e => onLocation(e.target.value)}>
            <option value="All">All</option>
            {locations.map(loc => <option key={loc} value={loc}>{loc}</option>)}
          </select>
        </div>
        <div className="field">
          <label>Type</label>
          <select value={type} onChange={e => onType(e.target.value)}>
            <option value="All">All</option>
            <option value="Internship">Internship</option>
            <option value="Full-time">Full-time</option>
          </select>
        </div>
        <div className="field">
          <label>Sort</label>
          <select value={sort} onChange={e => onSort(e.target.value)}>
            <option value="">Default</option>
            <option value="asc">A → Z</option>
            <option value="desc">Z → A</option>
          </select>
        </div>
      </div>
    </div>
  )
}

export default Filters
