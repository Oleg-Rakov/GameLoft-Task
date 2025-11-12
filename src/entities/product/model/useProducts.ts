import { useQuery } from '@tanstack/react-query'
import { getProducts } from '../api/getProducts'
import type { Product } from './product'

export function useProducts() {
  return useQuery<Product[]>({
    queryKey: ['products'],
    queryFn: getProducts,
    staleTime: 60_000,
  })
}
