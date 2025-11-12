import { memo } from 'react'

type ProductImageProps = {
  src: string
  alt: string
  eager?: boolean
  sizes?: string
}

const WIDTH = 1200
const HEIGHT = 900

function ProductImageBase({ src, alt, eager = false, sizes }: ProductImageProps) {
  return (
    <div className="aspect-[4/3] w-full overflow-hidden bg-gray-100">
      <img
        src={src}
        alt={alt}
        width={WIDTH}
        height={HEIGHT}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        sizes={sizes ?? '(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw'}
        className="h-full w-full transform-gpu object-cover transition-transform duration-150 will-change-transform group-hover:scale-[1.02]"
      />
    </div>
  )
}

export const ProductImage = memo(ProductImageBase)
