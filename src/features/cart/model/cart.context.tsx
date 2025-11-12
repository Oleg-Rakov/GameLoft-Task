import { createContext, PropsWithChildren, useContext, useMemo, useReducer } from 'react'

import { cartReducer, initialCartState, CartState, CartAction } from './cart.reducer'
import { selectTotals, selectCount } from './cart.selectors'

import { Product } from '@/entities/product/model/product'

type CartContextValue = {
  state: CartState
  dispatch: React.Dispatch<CartAction>
  add: (p: Product) => void
  inc: (id: string) => void
  dec: (id: string) => void
  remove: (id: string) => void
  clear: () => void
  totals: ReturnType<typeof selectTotals>
  count: number
}

const CartContext = createContext<CartContextValue | undefined>(undefined)

export function CartProvider({ children }: PropsWithChildren) {
  const [state, dispatch] = useReducer(cartReducer, initialCartState)
  const totals = useMemo(() => selectTotals(state), [state])
  const count = useMemo(() => selectCount(state), [state])

  const value: CartContextValue = {
    state,
    dispatch,
    add: (product) => dispatch({ type: 'ADD', product }),
    inc: (id) => dispatch({ type: 'INC', id }),
    dec: (id) => dispatch({ type: 'DEC', id }),
    remove: (id) => dispatch({ type: 'REMOVE', id }),
    clear: () => dispatch({ type: 'CLEAR' }),
    totals,
    count,
  }
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCartContext() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCartContext must be used within CartProvider')
  return ctx
}
