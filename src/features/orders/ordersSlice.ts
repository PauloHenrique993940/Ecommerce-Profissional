import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { Order } from '@/types'

interface OrdersState {
  items: Order[]
}

const initialState: OrdersState = {
  items: [],
}

const ordersSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    addOrder: (state, action: PayloadAction<Order>) => {
      state.items.unshift(action.payload)
    },
    updateOrderStatus: (
      state,
      action: PayloadAction<{ orderId: string; status: Order['status'] }>,
    ) => {
      const order = state.items.find((item) => item.id === action.payload.orderId)
      if (order) {
        order.status = action.payload.status
      }
    },
  },
})

export const { addOrder, updateOrderStatus } = ordersSlice.actions
export default ordersSlice.reducer
