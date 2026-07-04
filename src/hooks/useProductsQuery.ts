import { useMemo } from 'react'
import { useQuery } from '@tanstack/react-query'
import { productsService } from '@/services/products.service'
import { QUERY_KEYS } from '@/utils/constants'
import type { Product, ProductFilters, SortOption } from '@/types'

const bySort = (sort: SortOption) => (a: Product, b: Product) => {
  switch (sort) {
    case 'price_asc':
      return a.price - b.price
    case 'price_desc':
      return b.price - a.price
    case 'rating_desc':
      return b.rating.rate - a.rating.rate
    case 'best_seller':
      return Number(b.isBestSeller) - Number(a.isBestSeller)
    case 'newest':
      return new Date(b.createdAt ?? '').getTime() - new Date(a.createdAt ?? '').getTime()
    default:
      return 0
  }
}

const matchesFilters = (product: Product, filters: ProductFilters) => {
  if (filters.availableOnly && (product.stock ?? 0) <= 0) return false
  if (filters.categories.length > 0 && !filters.categories.includes(product.category)) return false
  if (filters.brands.length > 0 && !filters.brands.includes(product.brand)) return false
  if (filters.rating && product.rating.rate < filters.rating) return false
  if (filters.minPrice && product.price < filters.minPrice) return false
  if (filters.maxPrice && product.price > filters.maxPrice) return false
  return true
}

export const useProductsQuery = (query: string, filters: ProductFilters, sort: SortOption) => {
  const productsQuery = useQuery({
    queryKey: [QUERY_KEYS.products],
    queryFn: productsService.getProducts,
  })

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase()
    return (productsQuery.data ?? [])
      .filter((product) => {
        if (!matchesFilters(product, filters)) return false
        if (!normalized) return true
        return (
          product.title.toLowerCase().includes(normalized) ||
          product.category.toLowerCase().includes(normalized) ||
          product.brand.toLowerCase().includes(normalized)
        )
      })
      .sort(bySort(sort))
  }, [productsQuery.data, query, filters, sort])

  return { ...productsQuery, data: filtered }
}
