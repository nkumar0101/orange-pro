export interface Product {
  id: number
  name: string
  price: number
  description: string
  image: string
  category: string
  badge?: string
}

export interface CartItem {
  product: Product
  quantity: number
}
