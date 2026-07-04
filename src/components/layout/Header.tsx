import { LayoutDashboard, MapPin, Menu, Search, ShoppingCart } from 'lucide-react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Input } from '@/components/ui/Input'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { setSearchQuery } from '@/features/products/productsSlice'

const navLinks = [
  { to: '/catalog', label: 'Todos' },
  { to: '/catalog?sort=best_seller', label: 'Mais vendidos' },
  { to: '/catalog?sort=discount', label: 'Ofertas' },
  { to: '/profile/orders', label: 'Meus pedidos' },
  { to: '/admin', label: 'Admin' },
]

export const Header = () => {
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const cartCount = useAppSelector((state) =>
    state.cart.items.reduce((acc, item) => acc + item.quantity, 0),
  )
  const search = useAppSelector((state) => state.products.query)

  return (
    <header className="sticky top-0 z-30 shadow-lg shadow-slate-950/12">
      <div className="bg-[#131921] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-4 py-3">
          <Link to="/" className="flex items-end gap-1 rounded-sm px-1 py-1 text-white outline-offset-2 hover:outline hover:outline-1 hover:outline-white">
            <span className="text-xl font-black tracking-tight sm:text-2xl">Lumina</span>
            <span className="pb-0.5 text-sm font-bold text-[#f3a847]">Market</span>
          </Link>

          <div className="hidden max-w-[150px] items-center gap-2 rounded-sm px-2 py-1 text-xs leading-tight outline-offset-2 hover:outline hover:outline-1 hover:outline-white md:flex">
            <MapPin className="h-4 w-4 text-white" />
            <span>
              <span className="block text-slate-300">Enviar para</span>
              <strong className="block text-sm text-white">Brasil</strong>
            </span>
          </div>

          <div className="relative order-3 flex w-full flex-1 md:order-none md:min-w-[360px]">
            <select
              aria-label="Categoria da busca"
              className="hidden rounded-l-md border-0 bg-slate-100 px-3 text-xs font-semibold text-slate-700 outline-none sm:block"
              defaultValue="all"
            >
              <option value="all">Todos</option>
              <option value="offers">Ofertas</option>
              <option value="top">Mais vendidos</option>
            </select>
            <Input
              className="h-11 rounded-none rounded-l-md border-0 bg-white pl-4 pr-12 text-[15px] text-slate-950 shadow-none focus:ring-2 focus:ring-[#f3a847]/70 sm:rounded-l-none"
              placeholder="Buscar produtos, marcas e categorias"
              value={search}
              onChange={(event) => {
                dispatch(setSearchQuery(event.target.value))
                navigate('/catalog')
              }}
            />
            <button
              type="button"
              className="absolute right-0 top-0 grid h-11 w-12 place-items-center rounded-r-md bg-[#f3a847] text-slate-950 transition hover:bg-[#f7ca00]"
              aria-label="Buscar"
              onClick={() => navigate('/catalog')}
            >
              <Search className="h-5 w-5" />
            </button>
          </div>

          <div className="ml-auto flex items-center gap-1 text-sm md:ml-0">
            <NavLink
              to="/profile"
              className="hidden rounded-sm px-2 py-1 leading-tight outline-offset-2 hover:outline hover:outline-1 hover:outline-white sm:block"
            >
              <span className="block text-xs text-slate-300">Olá, entre</span>
              <strong>Conta</strong>
            </NavLink>
            <NavLink
              to="/profile/orders"
              className="hidden rounded-sm px-2 py-1 leading-tight outline-offset-2 hover:outline hover:outline-1 hover:outline-white lg:block"
            >
              <span className="block text-xs text-slate-300">Devoluções</span>
              <strong>Pedidos</strong>
            </NavLink>
            <NavLink
              to="/admin"
              className="hidden rounded-sm p-2 outline-offset-2 hover:outline hover:outline-1 hover:outline-white md:inline-flex"
              aria-label="Painel administrativo"
            >
              <LayoutDashboard className="h-5 w-5" />
            </NavLink>
            <NavLink
              to="/cart"
              className="relative flex items-end gap-1 rounded-sm px-2 py-1 font-bold outline-offset-2 hover:outline hover:outline-1 hover:outline-white"
              aria-label="Carrinho"
            >
              <span className="relative">
                <ShoppingCart className="h-7 w-7" />
                {cartCount > 0 ? (
                  <span className="absolute -right-1 -top-2 min-w-5 rounded-full bg-[#f3a847] px-1 text-center text-xs font-black text-slate-950">
                    {cartCount}
                  </span>
                ) : null}
              </span>
              <span className="hidden sm:inline">Carrinho</span>
            </NavLink>
          </div>
        </div>
      </div>

      <div className="bg-[#232f3e] text-white">
        <div className="mx-auto flex max-w-7xl items-center gap-1 overflow-x-auto px-4 py-2 text-sm">
          <Link to="/catalog" className="flex items-center gap-2 whitespace-nowrap rounded-sm px-2 py-1 font-bold hover:outline hover:outline-1 hover:outline-white">
            <Menu className="h-4 w-4" />
            Todos
          </Link>
          <nav className="flex items-center gap-1">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={false}
                className={({ isActive }) =>
                  `whitespace-nowrap rounded-sm px-3 py-1.5 transition hover:outline hover:outline-1 hover:outline-white ${
                    isActive
                      ? 'bg-white/10 text-[#f3a847]'
                      : 'text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </div>
    </header>
  )
}
