import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { CartItem, Product } from '@/types'
import { COUPON_CODES, FREE_SHIPPING_THRESHOLD, SHIPPING_BASE } from '@/utils/constants'

interface CartState {
  items: CartItem[]
  coupon?: string
}

const initialState: CartState = {
  items: [],
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<{ product: Product; quantity?: number }>) => {
      const { product, quantity = 1 } = action.payload
      const existing = state.items.find((item) => item.product.id === product.id)
      if (existing) {
        existing.quantity += quantity
      } else {
        state.items.push({ product, quantity })
      }
    },
    updateQuantity: (state, action: PayloadAction<{ productId: number; quantity: number }>) => {
      const item = state.items.find((cartItem) => cartItem.product.id === action.payload.productId)
      if (item) {
        item.quantity = Math.max(1, action.payload.quantity)
      }
    },
    removeFromCart: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter((item) => item.product.id !== action.payload)
    },
    clearCart: (state) => {
      state.items = []
      state.coupon = undefined
    },
    applyCoupon: (state, action: PayloadAction<string>) => {
      const code = action.payload.toUpperCase()
      if (COUPON_CODES[code]) {
        state.coupon = code
      }
    },
  },
})

export const cartSelectors = {
  subtotal: (state: CartState) =>
    state.items.reduce((acc, item) => acc + item.product.price * item.quantity, 0),
  discount: (state: CartState) =>
    state.coupon ? cartSelectors.subtotal(state) * COUPON_CODES[state.coupon] : 0,
  shipping: (state: CartState) =>
    cartSelectors.subtotal(state) >= FREE_SHIPPING_THRESHOLD || state.items.length === 0
      ? 0
      : SHIPPING_BASE,
  total: (state: CartState) =>
    cartSelectors.subtotal(state) - cartSelectors.discount(state) + cartSelectors.shipping(state),
}

export const { addToCart, updateQuantity, removeFromCart, clearCart, applyCoupon } =
  cartSlice.actions
export default cartSlice.reducer
