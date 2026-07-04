import { api } from '@/services/api'
import type { Product } from '@/types'

const toProduct = (raw: Omit<Product, 'brand'>): Product => ({
  ...raw,
  brand: raw.title.split(' ')[0] || 'Generic',
  isBestSeller: raw.rating.count > 250,
  createdAt: new Date(Date.now() - Math.floor(Math.random() * 90) * 86400000).toISOString(),
  stock: Math.max(0, Math.floor(raw.rating.count / 4)),
})

export const productsService = {
  async getProducts(): Promise<Product[]> {
    const { data } = await api.get<Omit<Product, 'brand'>[]>('/products')
    return data.map(toProduct)
  },
  async getProductById(id: number): Promise<Product> {
    const { data } = await api.get<Omit<Product, 'brand'>>(`/products/${id}`)
    return toProduct(data)
  },
  async getCategories(): Promise<string[]> {
    const { data } = await api.get<string[]>('/products/categories')
    return data
  },
}
