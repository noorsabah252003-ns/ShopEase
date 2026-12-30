import { Link } from 'react-router-dom'
import CartItem from '../components/CartItem.jsx'
import CartSummary from '../components/CartSummary.jsx'
import { useCart } from '../context/CartContext.jsx'

export default function Cart() {
  const { lines, clearCart } = useCart()

  if (lines.length === 0) {
    return (
      <div className="center">
        <h1>Your cart is empty</h1>
        <Link to="/" className="btn">Browse products</Link>
      </div>
    )
  }

  return (
    <>
      <h1>Your cart</h1>
      <div className="split">
        <div>
          <ul className="cart-list">
            {lines.map((item) => <CartItem key={item.id} item={item} />)}
          </ul>
          <button type="button" className="btn btn--ghost" onClick={clearCart}>Clear cart</button>
        </div>
        <CartSummary>
          <Link to="/checkout" className="btn">Proceed to checkout</Link>
        </CartSummary>
      </div>
    </>
  )
}
