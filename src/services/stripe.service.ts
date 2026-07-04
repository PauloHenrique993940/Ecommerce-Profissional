import { loadStripe } from '@stripe/stripe-js'
import type { CartItem } from '@/types'

export const stripeService = {
  async checkout(items: CartItem[]) {
    const publishableKey = import.meta.env.VITE_STRIPE_PUBLIC_KEY
    const checkoutUrl = import.meta.env.VITE_STRIPE_CHECKOUT_URL
    if (!publishableKey) {
      throw new Error('Configure VITE_STRIPE_PUBLIC_KEY para habilitar Stripe Checkout.')
    }
    if (!checkoutUrl) {
      throw new Error('Configure VITE_STRIPE_CHECKOUT_URL para redirecionamento do Checkout.')
    }
    const stripe = await loadStripe(publishableKey)
    if (!stripe) {
      throw new Error('Stripe indisponível no momento.')
    }
    if (items.length === 0) throw new Error('Carrinho vazio para checkout.')
    window.location.assign(checkoutUrl)
  },
}
