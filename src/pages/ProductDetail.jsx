import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import NotFound from './NotFound.jsx'
import QuantityStepper from '../components/QuantityStepper.jsx'
import RelatedProducts from '../components/RelatedProducts.jsx'
import { useCart } from '../context/CartContext.jsx'
import { useToast } from '../context/ToastContext.jsx'
import products from '../data/products.json'
import { formatPrice } from '../utils/format.js'

export default function ProductDetail() {
  const { id } = useParams()
  const product = products.find((p) => String(p.id) === id)
  const { addItem } = useCart()
  const showToast = useToast()
  const [qty, setQty] = useState(1)

  if (!product) return <NotFound message="We couldn't find that product." />

  const handleAdd = () => {
    addItem(product.id, qty)
    showToast(`${qty} × ${product.name} added to cart`)
  }

  return (
    <>
      <Link to="/">← Back to products</Link>
      <div className="detail">
        <img src={product.image} alt={product.name} />
        <div>
          <p className="product__category">{product.category}</p>
          <h1>{product.name}</h1>
          <p className="product__price">{formatPrice(product.price)}</p>
          <p>{product.description}</p>
          <div className="detail__actions">
            <QuantityStepper value={qty} onChange={setQty} />
            <button type="button" className="btn" onClick={handleAdd}>Add to Cart</button>
          </div>
        </div>
      </div>
      <RelatedProducts product={product} products={products} />
    </>
  )
}
