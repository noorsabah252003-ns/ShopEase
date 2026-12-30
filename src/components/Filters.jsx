import { titleCase } from '../utils/format.js'

export default function Filters({ categories, filters, dispatch, open }) {
  const set = (field) => (e) => dispatch({ type: 'set', field, value: e.target.value })

  return (
    <aside id="filters" className={`filters ${open ? 'filters--open' : ''}`}>
      <fieldset>
        <legend>Category</legend>
        {categories.map((c) => (
          <label key={c} className="filters__check">
            <input
              type="checkbox"
              checked={filters.categories.includes(c)}
              onChange={() => dispatch({ type: 'toggleCategory', category: c })}
            />
            {titleCase(c)}
          </label>
        ))}
      </fieldset>
      <fieldset>
        <legend>Price range ($)</legend>
        <div className="filters__range">
          <input className="input" type="number" min="0" placeholder="Min" aria-label="Minimum price"
            value={filters.min} onChange={set('min')} />
          <input className="input" type="number" min="0" placeholder="Max" aria-label="Maximum price"
            value={filters.max} onChange={set('max')} />
        </div>
      </fieldset>
      <fieldset>
        <legend>Sort by</legend>
        <select className="input" aria-label="Sort by" value={filters.sort} onChange={set('sort')}>
          <option value="default">Featured</option>
          <option value="price-asc">Price: low to high</option>
          <option value="price-desc">Price: high to low</option>
          <option value="name">Name</option>
        </select>
      </fieldset>
      <button type="button" className="btn btn--ghost" onClick={() => dispatch({ type: 'reset' })}>
        Reset filters
      </button>
    </aside>
  )
}
