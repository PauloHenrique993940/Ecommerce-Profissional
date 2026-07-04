import { useMemo } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import toast from 'react-hot-toast'
import { EmptyState } from '@/components/common/EmptyState'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { updateProfile } from '@/features/user/userSlice'
import { logout } from '@/features/auth/authSlice'
import { productsService } from '@/services/products.service'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { formatCurrency } from '@/utils/currency'
import { useQuery } from '@tanstack/react-query'
import { QUERY_KEYS } from '@/utils/constants'

const schema = z.object({
  name: z.string().min(3, 'Nome obrigatório'),
  email: z.string().email('Email inválido'),
})
type ProfileForm = z.infer<typeof schema>

export const ProfilePage = () => {
  const dispatch = useAppDispatch()
  const auth = useAppSelector((state) => state.auth)
  const orders = useAppSelector((state) => state.orders.items)
  const favoriteIds = useAppSelector((state) => state.favorites.ids)
  const productsQuery = useQuery({
    queryKey: [QUERY_KEYS.products],
    queryFn: productsService.getProducts,
  })
  const favorites = useMemo(
    () => (productsQuery.data ?? []).filter((product) => favoriteIds.includes(product.id)),
    [favoriteIds, productsQuery.data],
  )

  const { register, handleSubmit, formState } = useForm<ProfileForm>({
    resolver: zodResolver(schema),
    values: {
      name: auth.user?.name ?? '',
      email: auth.user?.email ?? '',
    },
  })

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900">
        <h1 className="text-2xl font-bold">Meu perfil</h1>
        <form
          className="mt-3 grid gap-3 md:grid-cols-2"
          onSubmit={handleSubmit((data) => {
            dispatch(updateProfile(data))
            toast.success('Dados atualizados.')
          })}
        >
          <div>
            <Input placeholder="Nome" {...register('name')} />
            <p className="text-xs text-red-500">{formState.errors.name?.message}</p>
          </div>
          <div>
            <Input placeholder="Email" {...register('email')} />
            <p className="text-xs text-red-500">{formState.errors.email?.message}</p>
          </div>
          <div className="md:col-span-2 flex gap-2">
            <Button type="submit">Salvar</Button>
            <Button type="button" variant="secondary" onClick={() => dispatch(logout())}>
              Sair
            </Button>
          </div>
        </form>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900">
        <h2 className="text-xl font-semibold">Histórico de pedidos</h2>
        {orders.length === 0 ? (
          <EmptyState title="Nenhum pedido ainda" description="Seus pedidos aparecerão aqui." />
        ) : (
          <div className="mt-3 space-y-2">
            {orders.map((order) => (
              <article key={order.id} className="rounded-xl border border-slate-200 p-3 dark:border-slate-700">
                <p className="text-xs text-slate-500">{new Date(order.createdAt).toLocaleString('pt-BR')}</p>
                <p className="font-semibold">{formatCurrency(order.total)}</p>
                <p className="text-sm capitalize">{order.status}</p>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900">
        <h2 className="text-xl font-semibold">Favoritos</h2>
        {favorites.length === 0 ? (
          <EmptyState title="Sem favoritos" description="Salve produtos para ver depois." />
        ) : (
          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {favorites.map((item) => (
              <article key={item.id} className="rounded-xl border border-slate-200 p-3 dark:border-slate-700">
                <p className="line-clamp-2 text-sm">{item.title}</p>
                <p className="mt-2 font-bold">{formatCurrency(item.price)}</p>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
