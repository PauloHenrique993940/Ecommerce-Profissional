import { combineReducers, configureStore } from '@reduxjs/toolkit'
import { persistReducer, persistStore } from 'redux-persist'
import createWebStorage from 'redux-persist/es/storage/createWebStorage'
import authReducer from '@/features/auth/authSlice'
import cartReducer from '@/features/cart/cartSlice'
import productsReducer from '@/features/products/productsSlice'
import categoriesReducer from '@/features/categories/categoriesSlice'
import favoritesReducer from '@/features/favorites/favoritesSlice'
import ordersReducer from '@/features/orders/ordersSlice'
import userReducer from '@/features/user/userSlice'

const storage = createWebStorage('local')

const persistConfig = {
  key: 'ecommerce',
  storage,
  whitelist: ['cart', 'favorites', 'auth', 'orders', 'user'],
}

const rootReducer = combineReducers({
  auth: authReducer,
  cart: cartReducer,
  products: productsReducer,
  categories: categoriesReducer,
  favorites: favoritesReducer,
  orders: ordersReducer,
  user: userReducer,
})

const persistedReducer = persistReducer(persistConfig, rootReducer)

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
      },
    }),
})

export const persistor = persistStore(store)
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
