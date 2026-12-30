import { Link } from 'react-router-dom'
import QuantityStepper from './QuantityStepper.jsx'
import { useCart } from '../context/CartContext.jsx'
import { formatPrice } from '../utils/format.js'

export default function CartItem({ item }) {
  const { updateQty, removeItem } = useCart()

  return (
    <li className="cart-item">
      <img src={item.image} alt="" />
      <div className="cart-item__info">
        <Link to={`/product/${item.id}`}>{item.name}</Link>
        <span className="muted">{formatPrice(item.price)} each</span>
      </div>
      <QuantityStepper value={item.qty} onChange={(q) => updateQty(item.id, q)}
        label={`Quantity of ${item.name}`} />
      <strong className="cart-item__total">
        {formatPrice((Math.round(item.price * 100) * item.qty) / 100)}
      </strong>
      <button type="button" className="btn btn--link" onClick={() => removeItem(item.id)}
        aria-label={`Remove ${item.name}`}>Remove</button>
    </li>
  )
}
