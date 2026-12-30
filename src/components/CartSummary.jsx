import { useCart } from '../context/CartContext.jsx'
import { formatPrice } from '../utils/format.js'

export default function CartSummary({ children }) {
  const { subtotal, tax, total } = useCart()

  return (
    <aside className="panel summary">
      <h2>Order summary</h2>
      <dl>
        <div><dt>Subtotal</dt><dd>{formatPrice(subtotal)}</dd></div>
        <div><dt>Tax (10%)</dt><dd>{formatPrice(tax)}</dd></div>
        <div className="summary__total"><dt>Grand total</dt><dd>{formatPrice(total)}</dd></div>
      </dl>
      {children}
    </aside>
  )
}
