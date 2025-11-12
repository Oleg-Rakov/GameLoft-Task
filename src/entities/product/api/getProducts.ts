import { fetchJson } from '@/shared/api/http'
import { Product, Product as ProductFactory, ProductInit } from '@/entities/product/model/product'

export async function getProducts(): Promise<Product[]> {
  const raw = await fetchJson<ProductInit[]>('/products.json')
  return raw.map(ProductFactory.create)
}
