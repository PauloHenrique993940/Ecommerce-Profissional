import { updateOrderStatus } from '@/features/orders/ordersSlice'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { formatCurrency } from '@/utils/currency'

export const AdminOrdersPage = () => {
  const dispatch = useAppDispatch()
  const orders = useAppSelector((state) => state.orders.items)

  return (
    <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900">
      <h1 className="text-2xl font-bold">CRUD de Pedidos</h1>
      {orders.length === 0 ? (
        <p className="text-sm text-slate-500">Ainda não há pedidos cadastrados.</p>
      ) : (
        <ul className="space-y-2">
          {orders.map((order) => (
            <li key={order.id} className="rounded-xl border border-slate-200 p-3 dark:border-slate-700">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-sm font-medium">Pedido #{order.id.slice(0, 8)}</p>
                  <p className="text-xs text-slate-500">{new Date(order.createdAt).toLocaleString('pt-BR')}</p>
                </div>
                <p className="font-bold">{formatCurrency(order.total)}</p>
              </div>
              <div className="mt-2 flex gap-2">
                {(['pending', 'paid', 'shipped', 'delivered', 'cancelled'] as const).map((status) => (
                  <button
                    type="button"
                    key={status}
                    className={`rounded-full px-2 py-1 text-xs ${
                      order.status === status
                        ? 'bg-blue-600 text-white'
                        : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                    onClick={() => dispatch(updateOrderStatus({ orderId: order.id, status }))}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
