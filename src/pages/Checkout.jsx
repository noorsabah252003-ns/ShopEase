import { useState } from 'react'
import { Link } from 'react-router-dom'
import CheckoutForm from '../components/CheckoutForm.jsx'
import CartSummary from '../components/CartSummary.jsx'
import { useCart } from '../context/CartContext.jsx'
import { formatPrice } from '../utils/format.js'

export default function Checkout() {
  const { lines, total, clearCart } = useCart()
  const [order, setOrder] = useState(null)

  const handleSuccess = (customer) => {
    setOrder({ ...customer, total })
    clearCart()
  }

  if (order) {
    return (
      <div className="center">
        <h1>🎉 Order placed!</h1>
        <p>
          Thank you, {order.name.trim()}. Your order total is <strong>{formatPrice(order.total)}</strong>.
          A confirmation would be sent to {order.email.trim()}.
        </p>
        <Link to="/" className="btn">Continue shopping</Link>
      </div>
    )
  }

  if (lines.length === 0) {
    return (
      <div className="center">
        <h1>Nothing to check out</h1>
        <p>Add something to your cart first.</p>
        <Link to="/" className="btn">Browse products</Link>
      </div>
    )
  }

  return (
    <>
      <h1>Checkout</h1>
      <div className="split">
        <CheckoutForm onSuccess={handleSuccess} />
        <CartSummary>
          <ul className="summary__items">
            {lines.map((l) => <li key={l.id}>{l.qty} × {l.name}</li>)}
          </ul>
        </CartSummary>
      </div>
    </>
  )
}
