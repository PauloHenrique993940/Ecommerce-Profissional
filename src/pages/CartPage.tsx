import { Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { EmptyState } from '@/components/common/EmptyState'
import { applyCoupon, cartSelectors, removeFromCart, updateQuantity } from '@/features/cart/cartSlice'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { formatCurrency } from '@/utils/currency'
import { useState } from 'react'

export const CartPage = () => {
  const dispatch = useAppDispatch()
  const [coupon, setCoupon] = useState('')
  const cart = useAppSelector((state) => state.cart)
  const subtotal = cartSelectors.subtotal(cart)
  const discount = cartSelectors.discount(cart)
  const shipping = cartSelectors.shipping(cart)
  const total = cartSelectors.total(cart)

  if (cart.items.length === 0) {
    return <EmptyState title="Seu carrinho está vazio" description="Adicione produtos para continuar." />
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
      <section className="space-y-3">
        {cart.items.map((item) => (
          <article
            key={item.product.id}
            className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-900"
          >
            <img src={item.product.image} alt={item.product.title} className="h-24 w-24 object-contain" />
            <div className="flex-1">
              <p className="font-medium">{item.product.title}</p>
              <p className="text-sm text-slate-500">{formatCurrency(item.product.price)}</p>
              <div className="mt-2 flex items-center gap-2">
                <input
                  type="number"
                  min={1}
                  value={item.quantity}
                  onChange={(event) =>
                    dispatch(updateQuantity({ productId: item.product.id, quantity: Number(event.target.value) }))
                  }
                  className="w-20 rounded-lg border border-slate-200 px-2 py-1 dark:border-slate-700 dark:bg-slate-900"
                  aria-label="Atualizar quantidade"
                />
                <button
                  type="button"
                  className="text-red-500"
                  onClick={() => dispatch(removeFromCart(item.product.id))}
                  aria-label="Remover item"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </article>
        ))}
      </section>
      <aside className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900">
        <h2 className="text-lg font-bold">Resumo da compra</h2>
        <div className="flex gap-2">
          <Input value={coupon} onChange={(event) => setCoupon(event.target.value)} placeholder="Cupom" />
          <Button onClick={() => dispatch(applyCoupon(coupon))}>Aplicar</Button>
        </div>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>{formatCurrency(subtotal)}</span>
          </div>
          <div className="flex justify-between">
            <span>Desconto</span>
            <span>-{formatCurrency(discount)}</span>
          </div>
          <div className="flex justify-between">
            <span>Frete</span>
            <span>{shipping === 0 ? 'Grátis' : formatCurrency(shipping)}</span>
          </div>
          <div className="flex justify-between border-t border-slate-200 pt-2 text-base font-bold dark:border-slate-700">
            <span>Total</span>
            <span>{formatCurrency(total)}</span>
          </div>
        </div>
        <Link to="/checkout" className="block">
          <Button className="w-full">Finalizar compra</Button>
        </Link>
      </aside>
    </div>
  )
}
