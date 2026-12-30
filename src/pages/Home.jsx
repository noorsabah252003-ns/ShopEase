import { useState } from 'react'
import Filters from '../components/Filters.jsx'
import SearchBar from '../components/SearchBar.jsx'
import ProductGrid from '../components/ProductGrid.jsx'
import { useProducts } from '../hooks/useProducts.js'
import { useFilters } from '../hooks/useFilters.js'

export default function Home() {
  const { products, loading } = useProducts()
  const { filters, dispatch, visible } = useFilters(products)
  const [filtersOpen, setFiltersOpen] = useState(false)
  const categories = [...new Set(products.map((p) => p.category))]

  return (
    <div className="home">
      <button type="button" className="btn btn--ghost filters-toggle" aria-expanded={filtersOpen}
        aria-controls="filters" onClick={() => setFiltersOpen((o) => !o)}>
        {filtersOpen ? 'Hide filters' : 'Show filters'}
      </button>
      <Filters categories={categories} filters={filters} dispatch={dispatch} open={filtersOpen} />
      <section>
        <SearchBar value={filters.search}
          onChange={(value) => dispatch({ type: 'set', field: 'search', value })} />
        {!loading && <p className="muted">{visible.length} of {products.length} products</p>}
        <ProductGrid products={visible} loading={loading} />
      </section>
    </div>
  )
}
