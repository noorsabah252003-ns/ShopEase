import { useMemo, useReducer } from 'react'

const initialFilters = { search: '', categories: [], min: '', max: '', sort: 'default' }

function filtersReducer(state, action) {
  switch (action.type) {
    case 'set':
      return { ...state, [action.field]: action.value }
    case 'toggleCategory':
      return {
        ...state,
        categories: state.categories.includes(action.category)
          ? state.categories.filter((c) => c !== action.category)
          : [...state.categories, action.category],
      }
    case 'reset':
      return initialFilters
    default:
      return state
  }
}

const sorters = {
  'price-asc': (a, b) => a.price - b.price,
  'price-desc': (a, b) => b.price - a.price,
  name: (a, b) => a.name.localeCompare(b.name),
}

export function useFilters(products) {
  const [filters, dispatch] = useReducer(filtersReducer, initialFilters)

  const visible = useMemo(() => {
    const { search, categories, min, max, sort } = filters
    const query = search.trim().toLowerCase()
    const result = products.filter(
      (p) =>
        p.name.toLowerCase().includes(query) &&
        (categories.length === 0 || categories.includes(p.category)) &&
        (min === '' || p.price >= Number(min)) &&
        (max === '' || p.price <= Number(max)),
    )
    return sorters[sort] ? result.sort(sorters[sort]) : result
  }, [products, filters])

  return { filters, dispatch, visible }
}
