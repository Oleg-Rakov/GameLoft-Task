// model
export type Product = Readonly<{
  id: string
  title: string
  description: string
  image: string
  price: number
}>

// input data for create
export type ProductInit = {
  id: string
  title: string
  description?: string
  image?: string
  price: number | string
}

export const Product = {
  create(data: ProductInit): Product {
    return Object.freeze({
      id: data.id,
      title: data.title,
      description: data.description ?? '',
      image: data.image ?? '',
      price: typeof data.price === 'string' ? Number(data.price) : data.price,
    })
  },
}
