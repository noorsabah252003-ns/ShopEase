import { useEffect, useState } from 'react'
import products from '../data/products.json'

let loaded = false // skeletons appear only on the first load

export function useProducts(delay = 900) {
  const [loading, setLoading] = useState(!loaded)

  useEffect(() => {
    if (loaded) return
    const timer = setTimeout(() => {
      loaded = true
      setLoading(false)
    }, delay)
    return () => clearTimeout(timer)
  }, [delay])

  return { products, loading }
}
