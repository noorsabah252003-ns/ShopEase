import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { useToast } from '../context/ToastContext.jsx'
import { formatPrice } from '../utils/format.js'

export default function ProductCard({ product }) {
  const { addItem } = useCart()
  const showToast = useToast()
  const url = `/product/${product.id}`

  const handleAdd = () => {
    addItem(product.id)
    showToast(`${product.name} added to cart`)
  }

  return (
    <article className="product">
      <Link to={url}>
        <img src={product.image} alt={product.name} className="product__img" />
      </Link>
      <div className="product__body">
        <h3 className="product__title"><Link to={url}>{product.name}</Link></h3>
        <p className="product__category">{product.category}</p>
        <p className="product__price">{formatPrice(product.price)}</p>
        <button type="button" className="product__btn" onClick={handleAdd}>Add to Cart</button>
      </div>
    </article>
  )
}
