import type { User } from '@/types'

const ADMIN_EMAIL = 'admin@store.com'

export const authService = {
  async login(email: string, password: string) {
    void password
    const fakeToken = `jwt.${btoa(email)}.token`
    const user: User = {
      id: crypto.randomUUID(),
      name: email.split('@')[0],
      email,
      role: email === ADMIN_EMAIL ? 'admin' : 'customer',
      addresses: [],
    }
    localStorage.setItem('auth_token', fakeToken)
    return { token: fakeToken, user }
  },

  async register(name: string, email: string, password: string) {
    void password
    const fakeToken = `jwt.${btoa(email)}.token`
    const user: User = {
      id: crypto.randomUUID(),
      name,
      email,
      role: 'customer',
      addresses: [],
    }
    localStorage.setItem('auth_token', fakeToken)
    return { token: fakeToken, user }
  },

  logout() {
    localStorage.removeItem('auth_token')
  },
}
