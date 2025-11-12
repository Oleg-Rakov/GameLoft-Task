import { memo, useCallback, useId } from 'react'

import { motion, type MotionProps } from 'framer-motion'
import { toast } from 'sonner'

import { ProductImage } from './ProductImage'
import { Button } from '@/shared/ui/Button'
import { formatPrice } from '@/shared/lib/formatPrice'
import { useCart } from '@/features/cart/model/useCart'

import type { Product } from '../model/product'

import clsx from 'clsx'

type ProductCardViewProps = {
  product: Product
  onAdd: () => void
  eagerImage?: boolean
  className?: string
}

const cardMotion: MotionProps = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.18 },
}

export const ProductCardView = memo(function ProductCardView({
  product,
  onAdd,
  className,
}: ProductCardViewProps) {
  const titleId = useId()

  return (
    <motion.article
      {...cardMotion}
      aria-labelledby={titleId}
      className={clsx(
        'group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-100',
        className,
      )}
    >
      <ProductImage src={product.image} alt={product.title} />

      <div className="flex flex-col gap-2 p-4">
        <h3 id={titleId} className="line-clamp-2 text-base font-semibold text-gray-900">
          {product.title}
        </h3>

        <p className="line-clamp-3 text-sm text-gray-600">{product.description}</p>

        <div className="mt-2 flex items-center justify-between">
          <span className="text-lg font-bold text-gray-900">{formatPrice(product.price)}</span>

          <Button onClick={onAdd} aria-label={`Add ${product.title} to cart`}>
            Add to cart
          </Button>
        </div>
      </div>
    </motion.article>
  )
})

type ProductCardProps = {
  product: Product
  eagerImage?: boolean
  className?: string
}

export const ProductCard = memo(function ProductCard({
  product,
  eagerImage,
  className,
}: ProductCardProps) {
  const { add } = useCart()

  const handleAdd = useCallback(() => {
    add(product)
    toast.success('Added to cart', { description: product.title, duration: 800 })
  }, [add, product])

  return (
    <ProductCardView
      product={product}
      eagerImage={eagerImage}
      className={className}
      onAdd={handleAdd}
    />
  )
})

export default ProductCard
