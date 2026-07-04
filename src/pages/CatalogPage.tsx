import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { ProductCard } from '@/components/product/ProductCard'
import { ProductGridSkeleton } from '@/components/product/ProductGridSkeleton'
import { Input } from '@/components/ui/Input'
import { SectionHeader } from '@/components/common/SectionHeader'
import { useDebounce } from '@/hooks/useDebounce'
import { useProductsQuery } from '@/hooks/useProductsQuery'
import { productsService } from '@/services/products.service'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { setFilters, setSearchQuery, setSort } from '@/features/products/productsSlice'
import { QUERY_KEYS } from '@/utils/constants'
import type { SortOption } from '@/types'
import { EmptyState } from '@/components/common/EmptyState'

const PAGE_SIZE = 8

export const CatalogPage = () => {
  const dispatch = useAppDispatch()
  const [searchParams] = useSearchParams()
  const [page, setPage] = useState(1)
  const { query, filters, sort } = useAppSelector((state) => state.products)
  const debounced = useDebounce(query, 250)
  const productsQuery = useProductsQuery(debounced, filters, sort)
  const categoriesQuery = useQuery({
    queryKey: [QUERY_KEYS.categories],
    queryFn: productsService.getCategories,
  })

  const initialCategory = searchParams.get('category')
  useEffect(() => {
    if (initialCategory && filters.categories.length === 0) {
      dispatch(setFilters({ categories: [initialCategory] }))
    }
  }, [dispatch, filters.categories.length, initialCategory])

  const suggestions = useMemo(
    () =>
      (productsQuery.data ?? [])
        .filter((product) => product.title.toLowerCase().includes(debounced.toLowerCase()))
        .slice(0, 5),
    [debounced, productsQuery.data],
  )

  const currentItems = useMemo(
    () => (productsQuery.data ?? []).slice(0, page * PAGE_SIZE),
    [page, productsQuery.data],
  )

  const hasMore = (productsQuery.data ?? []).length > currentItems.length

  return (
    <div className="space-y-6">
      <SectionHeader title="Catálogo" subtitle="Busca inteligente, filtros e ordenação avançada" />

      <div className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <Input
            value={query}
            onChange={(event) => dispatch(setSearchQuery(event.target.value))}
            placeholder="Busque por nome, categoria ou marca..."
            aria-label="Busca inteligente de produtos"
          />
          {debounced.length > 1 && suggestions.length > 0 ? (
            <ul className="mt-2 rounded-xl border border-slate-200 bg-white p-2 text-sm dark:border-slate-700 dark:bg-slate-900">
              {suggestions.map((item) => (
                <li key={item.id} className="rounded-lg px-2 py-1 hover:bg-slate-100 dark:hover:bg-slate-800">
                  {item.title}
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        <select
          className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
          value={sort}
          onChange={(event) => dispatch(setSort(event.target.value as SortOption))}
          aria-label="Ordenação"
        >
          <option value="relevance">Relevância</option>
          <option value="price_asc">Menor preço</option>
          <option value="price_desc">Maior preço</option>
          <option value="rating_desc">Melhor avaliação</option>
          <option value="best_seller">Mais vendidos</option>
          <option value="newest">Mais recentes</option>
        </select>

        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={filters.availableOnly}
            onChange={(event) => dispatch(setFilters({ availableOnly: event.target.checked }))}
          />
          Apenas com estoque
        </label>
      </div>

      <div className="flex flex-wrap gap-2">
        {(categoriesQuery.data ?? []).map((category) => {
          const active = filters.categories.includes(category)
          return (
            <button
              key={category}
              type="button"
              className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                active
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-200'
              }`}
              onClick={() =>
                dispatch(
                  setFilters({
                    categories: active
                      ? filters.categories.filter((item) => item !== category)
                      : [...filters.categories, category],
                  }),
                )
              }
            >
              {category}
            </button>
          )
        })}
      </div>

      {productsQuery.isLoading ? (
        <ProductGridSkeleton />
      ) : currentItems.length === 0 ? (
        <EmptyState
          title="Nenhum produto encontrado"
          description="Ajuste os filtros ou tente uma nova busca."
        />
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {currentItems.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          {hasMore ? (
            <div className="text-center">
              <button
                type="button"
                className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white dark:bg-slate-100 dark:text-slate-900"
                onClick={() => setPage((prev) => prev + 1)}
              >
                Carregar mais
              </button>
            </div>
          ) : null}
        </>
      )}
    </div>
  )
}
