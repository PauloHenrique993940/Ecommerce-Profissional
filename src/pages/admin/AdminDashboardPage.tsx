import { BarChart, Bar, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { useAppSelector } from '@/store/hooks'

export const AdminDashboardPage = () => {
  const orders = useAppSelector((state) => state.orders.items)
  const chartData = orders.slice(0, 7).map((order) => ({
    id: order.id.slice(0, 6),
    total: Number(order.total.toFixed(2)),
  }))

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Dashboard Administrativo</h1>
      <div className="grid gap-3 md:grid-cols-4">
        <Card title="Pedidos" value={orders.length} />
        <Card title="Usuários Ativos" value={42} />
        <Card title="Produtos" value={20} />
        <Card title="Receita (mock)" value="R$ 18.240" />
      </div>
      <section className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900">
        <h2 className="mb-4 text-lg font-semibold">Pedidos recentes</h2>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="id" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="total" fill="#2563eb" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>
    </div>
  )
}

const Card = ({ title, value }: { title: string; value: string | number }) => (
  <article className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900">
    <p className="text-xs text-slate-500">{title}</p>
    <p className="mt-1 text-2xl font-black">{value}</p>
  </article>
)
