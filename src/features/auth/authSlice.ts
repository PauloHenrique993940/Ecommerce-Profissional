import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { authService } from '@/services/auth.service'
import type { User } from '@/types'

interface AuthState {
  token: string | null
  user: User | null
  loading: boolean
  error: string | null
}

const initialState: AuthState = {
  token: localStorage.getItem('auth_token'),
  user: null,
  loading: false,
  error: null,
}

export const loginAsync = createAsyncThunk(
  'auth/login',
  async ({ email, password }: { email: string; password: string }) =>
    authService.login(email, password),
)

export const registerAsync = createAsyncThunk(
  'auth/register',
  async ({ name, email, password }: { name: string; email: string; password: string }) =>
    authService.register(name, email, password),
)

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: (state) => {
      authService.logout()
      state.token = null
      state.user = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginAsync.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(loginAsync.fulfilled, (state, action) => {
        state.loading = false
        state.token = action.payload.token
        state.user = action.payload.user
      })
      .addCase(loginAsync.rejected, (state) => {
        state.loading = false
        state.error = 'Falha ao autenticar.'
      })
      .addCase(registerAsync.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(registerAsync.fulfilled, (state, action) => {
        state.loading = false
        state.token = action.payload.token
        state.user = action.payload.user
      })
      .addCase(registerAsync.rejected, (state) => {
        state.loading = false
        state.error = 'Falha ao cadastrar.'
      })
  },
})

export const { logout } = authSlice.actions
export default authSlice.reducer
