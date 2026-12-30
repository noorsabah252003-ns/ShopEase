export default function SkeletonCard() {
  return (
    <div className="product" aria-hidden="true">
      <div className="skeleton product__img" />
      <div className="product__body">
        <div className="skeleton skeleton--line" />
        <div className="skeleton skeleton--line skeleton--short" />
        <div className="skeleton skeleton--button" />
      </div>
    </div>
  )
}
