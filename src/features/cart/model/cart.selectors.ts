import { CartState } from './cart.reducer'

// 10% if qty > 5 for each position
export const BULK_DISCOUNT_QTY = 5
export const BULK_DISCOUNT_RATE = 0.1

export function selectCount(state: CartState): number {
  return Object.values(state.items).reduce((acc, l) => acc + l.qty, 0)
}

export function selectTotals(state: CartState) {
  let subtotal = 0
  let discount = 0
  for (const line of Object.values(state.items)) {
    const lineSubtotal = line.product.price * line.qty
    const lineDiscount = line.qty > BULK_DISCOUNT_QTY ? lineSubtotal * BULK_DISCOUNT_RATE : 0
    subtotal += lineSubtotal
    discount += lineDiscount
  }
  return { subtotal, discount, total: subtotal - discount }
}
