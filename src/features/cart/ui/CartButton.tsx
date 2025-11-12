import { Suspense, lazy, useCallback } from 'react'

import { Button } from '@/shared/ui/Button'
import { useCart } from '../model/useCart'

const CartDrawer = lazy(() => import('./CartDrawer'))

type CartButtonProps = {
  isOpen: boolean
  onCartOpen: (next: boolean) => void
}

export default function CartButton({ isOpen, onCartOpen }: CartButtonProps) {
  const { count } = useCart()

  const open = useCallback(() => onCartOpen(true), [onCartOpen])
  const close = useCallback(() => onCartOpen(false), [onCartOpen])

  return (
    <div className="relative">
      <Button onClick={open} aria-haspopup="dialog" aria-expanded={isOpen} aria-label="Open cart">
        Cart{count ? ` (${count})` : ''}
      </Button>

      <Suspense fallback={null}>{isOpen && <CartDrawer onClose={close} />}</Suspense>
    </div>
  )
}
