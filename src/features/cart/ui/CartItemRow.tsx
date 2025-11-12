import { motion } from 'framer-motion'
import { formatPrice } from '@/shared/lib/formatPrice'

export function CartItemRow({
  title,
  image,
  price,
  quantity,
  onInc,
  onDec,
  onRemove,
}: {
  title: string
  image: string
  price: number
  quantity: number
  onInc: () => void
  onDec: () => void
  onRemove: () => void
}) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      className="flex gap-3 rounded-xl border p-3"
    >
      <img
        src={image}
        alt={title}
        className="h-16 w-16 rounded-lg object-cover"
        width={64}
        height={64}
        loading="lazy"
        decoding="async"
      />
      <div className="min-w-0 flex-1">
        <p className="truncate font-medium">{title}</p>
        <p className="text-sm text-gray-500">{formatPrice(price)} each</p>
        <div className="mt-2 flex items-center gap-2">
          <button
            type="button"
            onClick={onDec}
            className="h-8 w-8 rounded-lg border text-lg leading-none"
            aria-label={`Decrease ${title}`}
          >
            −
          </button>
          <span className="w-6 text-center">{quantity}</span>
          <button
            type="button"
            onClick={onInc}
            className="h-8 w-8 rounded-lg border text-lg leading-none"
            aria-label={`Increase ${title}`}
          >
            ＋
          </button>
          <button
            type="button"
            onClick={onRemove}
            className="ml-auto text-sm text-red-600 hover:underline"
          >
            Remove
          </button>
        </div>
      </div>
    </motion.div>
  )
}
