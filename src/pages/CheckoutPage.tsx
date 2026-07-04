import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { cartSelectors, clearCart } from '@/features/cart/cartSlice'
import { addOrder } from '@/features/orders/ordersSlice'
import { stripeService } from '@/services/stripe.service'
import { useAppDispatch, useAppSelector } from '@/store/hooks'

const checkoutSchema = z.object({
  name: z.string().min(3, 'Informe o nome completo'),
  email: z.string().email('Email inválido'),
  street: z.string().min(4, 'Informe o endereço'),
  city: z.string().min(2, 'Informe a cidade'),
  zipCode: z.string().min(8, 'CEP inválido'),
})

type CheckoutForm = z.infer<typeof checkoutSchema>

export const CheckoutPage = () => {
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const cart = useAppSelector((state) => state.cart)
  const total = cartSelectors.total(cart)
  const { register, handleSubmit, formState } = useForm<CheckoutForm>({
    resolver: zodResolver(checkoutSchema),
  })

  const onSubmit = async () => {
    try {
      await stripeService.checkout(cart.items)
      dispatch(
        addOrder({
          id: crypto.randomUUID(),
          createdAt: new Date().toISOString(),
          items: cart.items,
          subtotal: cartSelectors.subtotal(cart),
          shipping: cartSelectors.shipping(cart),
          discount: cartSelectors.discount(cart),
          total,
          status: 'paid',
        }),
      )
      dispatch(clearCart())
      navigate('/checkout/success')
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Falha no checkout.')
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
      <form
        className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900"
        onSubmit={handleSubmit(onSubmit)}
      >
        <h1 className="text-2xl font-bold">Checkout</h1>
        <Input placeholder="Nome completo" {...register('name')} />
        <p className="text-xs text-red-500">{formState.errors.name?.message}</p>
        <Input placeholder="Email" {...register('email')} />
        <p className="text-xs text-red-500">{formState.errors.email?.message}</p>
        <Input placeholder="Endereço" {...register('street')} />
        <p className="text-xs text-red-500">{formState.errors.street?.message}</p>
        <Input placeholder="Cidade" {...register('city')} />
        <p className="text-xs text-red-500">{formState.errors.city?.message}</p>
        <Input placeholder="CEP" {...register('zipCode')} />
        <p className="text-xs text-red-500">{formState.errors.zipCode?.message}</p>
        <Button className="w-full" type="submit">
          Pagar com Stripe
        </Button>
      </form>

      <aside className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900">
        <h2 className="font-semibold">Resumo do pedido</h2>
        <p className="mt-2 text-sm text-slate-500">{cart.items.length} itens</p>
        <p className="mt-4 text-2xl font-black">R$ {total.toFixed(2)}</p>
      </aside>
    </div>
  )
}
