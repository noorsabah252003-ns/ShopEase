import { createContext, useContext, useEffect, useMemo, useReducer } from 'react'
import products from '../data/products.json'
import { MAX_QTY, TAX_RATE } from '../utils/format.js'

const STORAGE_KEY = 'shopease-cart'
const CartContext = createContext(null)
const clamp = (qty) => Math.min(MAX_QTY, Math.max(1, Math.floor(qty) || 1))

// Only { id, qty } is stored; names and prices always come from products.json.
function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    if (!Array.isArray(saved)) return []
    return saved
      .filter((item) => products.some((p) => p.id === item?.id))
      .map((item) => ({ id: item.id, qty: clamp(item.qty) }))
  } catch {
    return []
  }
}

function cartReducer(items, action) {
  switch (action.type) {
    case 'add': {
      const found = items.find((i) => i.id === action.id)
      if (!found) return [...items, { id: action.id, qty: clamp(action.qty) }]
      return items.map((i) => (i.id === action.id ? { ...i, qty: clamp(i.qty + action.qty) } : i))
    }
    case 'update':
      return items.map((i) => (i.id === action.id ? { ...i, qty: clamp(action.qty) } : i))
    case 'remove':
      return items.filter((i) => i.id !== action.id)
    case 'clear':
      return []
    default:
      return items
  }
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(cartReducer, undefined, loadCart)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      /* storage unavailable: cart lasts for this session only */
    }
  }, [items])

  const actions = useMemo(
    () => ({
      addItem: (id, qty = 1) => dispatch({ type: 'add', id, qty }),
      removeItem: (id) => dispatch({ type: 'remove', id }),
      updateQty: (id, qty) => dispatch({ type: 'update', id, qty }),
      clearCart: () => dispatch({ type: 'clear' }),
    }),
    [],
  )

  const lines = items.map((i) => ({ ...products.find((p) => p.id === i.id), qty: i.qty }))
  const count = lines.reduce((sum, l) => sum + l.qty, 0)
  // Work in cents to avoid floating point rounding errors.
  const subtotalCents = lines.reduce((sum, l) => sum + Math.round(l.price * 100) * l.qty, 0)
  const taxCents = Math.round(subtotalCents * TAX_RATE)

  const value = {
    lines,
    count,
    subtotal: subtotalCents / 100,
    tax: taxCents / 100,
    total: (subtotalCents + taxCents) / 100,
    ...actions,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export const useCart = () => useContext(CartContext)
