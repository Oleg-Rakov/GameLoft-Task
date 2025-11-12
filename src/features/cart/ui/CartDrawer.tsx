import { useEffect, useId } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { toast } from 'sonner'

import { formatPrice } from '@/shared/lib/formatPrice'
import { CartItemRow } from '@/features/cart/ui/CartItemRow'
import { useCart } from '../model/useCart'

type Props = { onClose: () => void }
type Totals = { subtotal: number; discount: number; total: number }

export default function CartDrawer({ onClose }: Props) {
  const { state, inc, dec, remove, totals, clear } = useCart()
  const items = Object.values(state.items)
  const titleId = useId()

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 z-40 bg-black/30" onClick={onClose} aria-hidden="true" />
      <motion.aside
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', stiffness: 260, damping: 30 }}
        className="absolute right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
      >
        <CartHeader titleId={titleId} onClose={onClose} />

        <div className="flex-1 overflow-y-auto p-4">
          <div className="relative min-h-32">
            <AnimatePresence initial={false}>
              {items.length === 0 ? (
                <motion.p
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 m-auto h-fit text-center text-gray-500"
                >
                  Cart is empty
                </motion.p>
              ) : (
                <div className="space-y-3">
                  {items.map(({ product, qty }) => (
                    <CartItemRow
                      key={product.id}
                      title={product.title}
                      image={product.image}
                      price={product.price}
                      quantity={qty}
                      onInc={() => inc(product.id)}
                      onDec={() => dec(product.id)}
                      onRemove={() => remove(product.id)}
                    />
                  ))}
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>
        {items.length > 0 && (
          <CartSummary
            totals={totals}
            onClear={clear}
            onCheckout={() => toast.info('Not implemented yet', { duration: 500 })}
          />
        )}
      </motion.aside>
    </div>
  )
}

function CartHeader({ titleId, onClose }: { titleId: string; onClose: () => void }) {
  return (
    <header className="sticky top-0 z-10 flex items-center justify-between border-b bg-white/95 p-4 backdrop-blur supports-[backdrop-filter]:bg-white/70">
      <h2 id={titleId} className="text-lg font-semibold">
        Your Cart
      </h2>
      <button
        type="button"
        className="text-sm text-gray-500 hover:text-gray-800"
        onClick={onClose}
        aria-label="Close cart"
      >
        Close
      </button>
    </header>
  )
}

function CartSummary({
  totals,
  onClear,
  onCheckout,
}: {
  totals: Totals
  onClear: () => void
  onCheckout?: () => void
}) {
  return (
    <footer className="space-y-2 border-t p-4">
      <div className="flex justify-between text-sm">
        <span>Subtotal</span>
        <span>{formatPrice(totals.subtotal)}</span>
      </div>
      <div className="flex justify-between text-sm text-green-600">
        <span>Discount (10% if qty &gt; 5)</span>
        <span>−{formatPrice(totals.discount)}</span>
      </div>
      <div className="flex justify-between text-base font-semibold">
        <span>Total</span>
        <span>{formatPrice(totals.total)}</span>
      </div>
      <div className="flex gap-2 pt-2">
        <button
          type="button"
          onClick={onClear}
          className="flex-1 rounded-xl border px-4 py-2 text-sm"
        >
          Clear
        </button>
        <button
          type="button"
          onClick={onCheckout}
          className="flex-1 rounded-xl bg-gray-900 px-4 py-2 text-sm text-white"
        >
          Checkout
        </button>
      </div>
    </footer>
  )
}
