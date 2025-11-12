import { useState } from 'react'

import { ProductCarousel } from './ui/ProductCarousel'
import { Container } from '@/shared/ui/Container'
import CartButton from '@/features/cart/ui/CartButton'

import { useProducts } from '@/entities/product/model/useProducts'
import { Product } from '@/entities/product/model/product'

import clsx from 'clsx'

export default function CatalogPage() {
  const [isCartOpen, setCartOpen] = useState(false)
  const { data = [], isLoading, isError } = useProducts()

  return (
    <Container>
      <CatalogHeader isCartOpen={isCartOpen} onCartOpen={setCartOpen} />
      <ProductsSection products={data} loading={isLoading} error={isError} />
      <CatalogFooter />
    </Container>
  )
}

function CatalogHeader({
  isCartOpen,
  onCartOpen,
}: {
  isCartOpen: boolean
  onCartOpen: (v: boolean) => void
}) {
  return (
    <header
      role="banner"
      className={clsx(
        'border-none',
        !isCartOpen &&
          'sticky top-0 z-40 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60',
      )}
    >
      <div className="flex items-center justify-between py-4">
        <h1 className="text-2xl font-bold">Gameloft Shop</h1>
        <CartButton isOpen={isCartOpen} onCartOpen={onCartOpen} />
      </div>
    </header>
  )
}

function ProductsSection({
  products,
  loading,
  error,
}: {
  products: Product[]
  loading: boolean
  error: boolean
}) {
  if (error) {
    return (
      <div className="rounded-xl bg-red-50 p-4 text-red-700">
        Failed to load products. Please try again later.
      </div>
    )
  }

  return (
    <section className="py-2" aria-live="polite">
      {loading ? <SkeletonCarousel /> : <ProductCarousel products={products} />}
    </section>
  )
}

function CatalogFooter() {
  return (
    <footer className="py-10 text-center text-sm text-gray-500">
      Carousel: 1 / 2 / 3 cards for mobile / tablet / desktop
    </footer>
  )
}

function SkeletonCarousel() {
  return (
    <div className="flex gap-[1.5rem] overflow-hidden px-1">
      {Array.from({ length: 3 }).map((_, i) => (
        <div
          key={i}
          className="h-64 shrink-0 basis-full animate-pulse rounded-2xl bg-gray-200 sm:basis-[calc((100%-1.5rem)/2)] lg:basis-[calc((100%-3rem)/3)]"
        />
      ))}
    </div>
  )
}
