import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

interface FavoritesState {
  ids: number[]
}

const initialState: FavoritesState = {
  ids: [],
}

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    toggleFavorite: (state, action: PayloadAction<number>) => {
      if (state.ids.includes(action.payload)) {
        state.ids = state.ids.filter((id) => id !== action.payload)
      } else {
        state.ids.push(action.payload)
      }
    },
    clearFavorites: (state) => {
      state.ids = []
    },
  },
})

export const { toggleFavorite, clearFavorites } = favoritesSlice.actions
export default favoritesSlice.reducer
