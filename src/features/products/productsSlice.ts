import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { ProductFilters, SortOption } from '@/types'

interface ProductsState {
  query: string
  sort: SortOption
  filters: ProductFilters
}

const initialState: ProductsState = {
  query: '',
  sort: 'relevance',
  filters: {
    categories: [],
    brands: [],
    availableOnly: false,
  },
}

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.query = action.payload
    },
    setSort: (state, action: PayloadAction<SortOption>) => {
      state.sort = action.payload
    },
    setFilters: (state, action: PayloadAction<Partial<ProductFilters>>) => {
      state.filters = { ...state.filters, ...action.payload }
    },
    resetFilters: (state) => {
      state.filters = initialState.filters
      state.sort = initialState.sort
      state.query = initialState.query
    },
  },
})

export const { setSearchQuery, setSort, setFilters, resetFilters } = productsSlice.actions
export default productsSlice.reducer
