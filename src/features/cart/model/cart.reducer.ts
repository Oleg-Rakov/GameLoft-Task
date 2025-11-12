import { Product } from '@/entities/product/model/product'

export type CartLine = { product: Product; qty: number }
export type CartState = { items: Record<string, CartLine> }

export type CartAction =
  | { type: 'ADD'; product: Product }
  | { type: 'INC'; id: string }
  | { type: 'DEC'; id: string }
  | { type: 'REMOVE'; id: string }
  | { type: 'CLEAR' }

export const initialCartState: CartState = { items: {} }

export function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD': {
      const id = action.product.id
      const qty = (state.items[id]?.qty ?? 0) + 1
      return { items: { ...state.items, [id]: { product: action.product, qty } } }
    }
    case 'INC': {
      const line = state.items[action.id]
      if (!line) return state
      return { items: { ...state.items, [action.id]: { ...line, qty: line.qty + 1 } } }
    }
    case 'DEC': {
      const line = state.items[action.id]
      if (!line) return state
      const next = line.qty - 1
      if (next <= 0) {
        const { [action.id]: _, ...rest } = state.items
        return { items: rest }
      }
      return { items: { ...state.items, [action.id]: { ...line, qty: next } } }
    }
    case 'REMOVE': {
      const { [action.id]: _, ...rest } = state.items
      return { items: rest }
    }
    case 'CLEAR':
      return initialCartState
    default:
      return state
  }
}
