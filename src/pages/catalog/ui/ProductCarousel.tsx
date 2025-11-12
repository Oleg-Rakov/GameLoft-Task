import Carousel from '@/shared/ui/Carousel'
import ProductCard from '@/entities/product/ui/ProductCard'
import { Product } from '@/entities/product/model/product'

export function ProductCarousel({ products }: { products: Product[] }) {
  return (
    <Carousel ariaLabel="Products" gap="1.5rem">
      {products.map((p, i) => (
        <div
          key={p.id}
          className="shrink-0 basis-full snap-start sm:basis-[calc((100%-var(--gap))/2)] lg:basis-[calc((100%-2*var(--gap))/3)]"
        >
          <ProductCard product={p} eagerImage={i < 3} />
        </div>
      ))}
    </Carousel>
  )
}
