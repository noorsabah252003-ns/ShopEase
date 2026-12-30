import ProductGrid from './ProductGrid.jsx'

export default function RelatedProducts({ product, products }) {
  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4)

  if (related.length === 0) return null

  return (
    <section className="related">
      <h2>Related products</h2>
      <ProductGrid products={related} />
    </section>
  )
}
