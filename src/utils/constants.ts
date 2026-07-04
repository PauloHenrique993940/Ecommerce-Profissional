export const QUERY_KEYS = {
  products: 'products',
  product: 'product',
  categories: 'categories',
} as const

export const SHIPPING_BASE = 24.9
export const FREE_SHIPPING_THRESHOLD = 399
export const COUPON_CODES: Record<string, number> = {
  PRIME10: 0.1,
  VIP20: 0.2,
}
