import { Link, NavLink } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { useTheme } from '../hooks/useTheme.js'

export default function Navbar() {
  const { count } = useCart()
  const { theme, toggleTheme } = useTheme()
  const linkClass = ({ isActive }) => (isActive ? 'nav__link nav__link--active' : 'nav__link')

  return (
    <header className="nav">
      <nav className="nav__inner">
        <Link to="/" className="nav__logo">ShopEase</Link>
        <div className="nav__links">
          <NavLink to="/" end className={linkClass}>Home</NavLink>
          <NavLink to="/cart" className={linkClass}>
            Cart
            {count > 0 && <span className="badge" aria-label={`${count} items`}>{count}</span>}
          </NavLink>
          <NavLink to="/checkout" className={linkClass}>Checkout</NavLink>
          <button
            type="button"
            className="nav__theme"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
        </div>
      </nav>
    </header>
  )
}
