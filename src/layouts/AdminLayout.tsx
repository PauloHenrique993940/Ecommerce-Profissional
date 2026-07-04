import { NavLink, Outlet } from 'react-router-dom'

export const AdminLayout = () => (
  <div className="space-y-4">
    <div className="flex flex-wrap gap-2 rounded-2xl border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-900">
      <AdminTab to="/admin">Dashboard</AdminTab>
      <AdminTab to="/admin/products">Produtos</AdminTab>
      <AdminTab to="/admin/categories">Categorias</AdminTab>
      <AdminTab to="/admin/users">Usuários</AdminTab>
      <AdminTab to="/admin/orders">Pedidos</AdminTab>
    </div>
    <Outlet />
  </div>
)

const AdminTab = ({ to, children }: { to: string; children: string }) => (
  <NavLink
    end={to === '/admin'}
    to={to}
    className={({ isActive }) =>
      `rounded-xl px-3 py-2 text-sm font-medium ${isActive ? 'bg-blue-600 text-white' : 'hover:bg-slate-100 dark:hover:bg-slate-800'}`
    }
  >
    {children}
  </NavLink>
)
