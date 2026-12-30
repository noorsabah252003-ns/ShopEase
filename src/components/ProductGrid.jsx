import ProductCard from './ProductCard.jsx'
import SkeletonCard from './SkeletonCard.jsx'

export default function ProductGrid({ products, loading }) {
  if (loading) {
    return (
      <div className="products" aria-busy="true">
        {Array.from({ length: 8 }, (_, i) => <SkeletonCard key={i} />)}
      </div>
    )
  }
  if (products.length === 0) return <p className="empty">No products match your filters.</p>

  return (
    <div className="products">
      {products.map((p) => <ProductCard key={p.id} product={p} />)}
    </div>
  )
}
