export type SortOption =
  | 'relevance'
  | 'price_asc'
  | 'price_desc'
  | 'rating_desc'
  | 'newest'
  | 'best_seller'

export interface Product {
  id: number
  title: string
  description: string
  price: number
  category: string
  image: string
  rating: {
    rate: number
    count: number
  }
  brand: string
  isBestSeller?: boolean
  createdAt?: string
  stock?: number
}

export interface Category {
  id: string
  name: string
  slug: string
}

export interface CartItem {
  product: Product
  quantity: number
}

export interface User {
  id: string
  name: string
  email: string
  role: 'customer' | 'admin'
  addresses: Address[]
}

export interface Address {
  id: string
  street: string
  city: string
  state: string
  zipCode: string
}

export interface Order {
  id: string
  createdAt: string
  items: CartItem[]
  subtotal: number
  shipping: number
  discount: number
  total: number
  status: 'pending' | 'paid' | 'shipped' | 'delivered' | 'cancelled'
}

export interface ProductFilters {
  categories: string[]
  brands: string[]
  minPrice?: number
  maxPrice?: number
  rating?: number
  availableOnly: boolean
}
