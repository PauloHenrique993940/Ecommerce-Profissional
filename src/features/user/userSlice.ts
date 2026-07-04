import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { Address, User } from '@/types'

interface UserState {
  profile: User | null
}

const initialState: UserState = {
  profile: null,
}

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUserProfile: (state, action: PayloadAction<User | null>) => {
      state.profile = action.payload
    },
    updateProfile: (state, action: PayloadAction<Partial<User>>) => {
      if (state.profile) {
        state.profile = { ...state.profile, ...action.payload }
      }
    },
    addAddress: (state, action: PayloadAction<Address>) => {
      if (state.profile) {
        state.profile.addresses.push(action.payload)
      }
    },
  },
})

export const { setUserProfile, updateProfile, addAddress } = userSlice.actions
export default userSlice.reducer
