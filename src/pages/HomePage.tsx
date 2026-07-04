import { useMemo } from 'react'
import { ArrowRight, BadgeCheck, ShieldCheck, Sparkles, Truck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { Newsletter } from '@/components/layout/Newsletter'
import { SectionHeader } from '@/components/common/SectionHeader'
import { ProductCard } from '@/components/product/ProductCard'
import { ProductGridSkeleton } from '@/components/product/ProductGridSkeleton'
import { productsService } from '@/services/products.service'
import { QUERY_KEYS } from '@/utils/constants'

const marketplaceHighlights = [
  { title: 'Ofertas do dia', text: 'Preços escolhidos para comprar agora', to: '/catalog?sort=discount' },
  { title: 'Entrega rastreada', text: 'Acompanhe seus pedidos no perfil', to: '/profile/orders' },
  { title: 'Mais vendidos', text: 'Produtos que os clientes mais levam', to: '/catalog?sort=best_seller' },
]

export const HomePage = () => {
  const productsQuery = useQuery({
    queryKey: [QUERY_KEYS.products],
    queryFn: productsService.getProducts,
  })
  const categoriesQuery = useQuery({
    queryKey: [QUERY_KEYS.categories],
    queryFn: productsService.getCategories,
  })

  const featured = useMemo(() => (productsQuery.data ?? []).slice(0, 8), [productsQuery.data])
  const heroProduct = featured[0]
  const heroGallery = featured.slice(1, 4)
  const animatedDeals = useMemo(() => [...featured, ...featured].slice(0, 12), [featured])
  const bestSellers = useMemo(
    () => (productsQuery.data ?? []).filter((item) => item.isBestSeller).slice(0, 4),
    [productsQuery.data],
  )

  return (
    <div className="space-y-6">
      <section className="relative isolate overflow-hidden bg-gradient-to-r from-[#24384c] via-[#304b63] to-[#d5a253] px-5 py-6 text-white shadow-xl shadow-slate-950/10 sm:px-8 lg:px-10 lg:py-10">
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(19,25,33,0.86),rgba(19,25,33,0.28)_58%,rgba(255,255,255,0.10))]" />

        <div className="grid gap-8 lg:min-h-[430px] lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div className="flex h-full flex-col justify-between gap-8 py-2 lg:gap-10">
            <div className="space-y-6 lg:space-y-7">
              <p className="inline-flex w-fit items-center gap-2 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-amber-100 backdrop-blur">
                <Sparkles className="h-3.5 w-3.5" />
                ofertas selecionadas
              </p>
              <div className="max-w-3xl space-y-5">
                <h1 className="max-w-3xl text-4xl font-black leading-[1.02] text-white sm:text-5xl lg:text-6xl">
                  Tudo para sua compra em um só lugar.
                </h1>
                <p className="max-w-xl text-base leading-7 text-slate-100 sm:text-lg">
                  Compare categorias, veja avaliações e adicione ao carrinho com a experiência direta de um grande marketplace.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/catalog"
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-[#ffd814] px-5 py-3 text-sm font-black text-slate-950 shadow-lg shadow-slate-950/20 transition hover:bg-[#f7ca00] sm:px-6"
                >
                  Comprar agora
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/catalog?sort=best_seller"
                  className="inline-flex items-center justify-center rounded-md border border-white/35 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10 sm:px-6"
                >
                  Ver mais vendidos
                </Link>
              </div>
            </div>

            <div className="hidden gap-3 text-sm text-stone-200 sm:grid sm:grid-cols-3">
              {[
                { icon: BadgeCheck, label: 'Compra verificada' },
                { icon: Truck, label: 'Entrega rastreada' },
                { icon: ShieldCheck, label: 'Pagamento protegido' },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-3 bg-white/[0.09] p-3 backdrop-blur">
                  <item.icon className="h-4 w-4 text-[#ffd814]" />
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative flex min-h-[270px] items-center justify-center sm:min-h-[360px] lg:min-h-[410px]">
            <div className="absolute inset-8 bg-[#ffd814]/20 blur-3xl" />
            {heroProduct ? (
              <Link
                to={`/products/${heroProduct.id}`}
                className="group relative z-10 flex aspect-[4/5] w-full max-w-[220px] items-center justify-center bg-white p-5 shadow-2xl shadow-black/30 transition hover:-translate-y-1 sm:max-w-[340px] sm:p-8 lg:max-w-[360px]"
                aria-label={`Ver produto ${heroProduct.title}`}
              >
                <img
                  src={heroProduct.image}
                  alt={heroProduct.title}
                  className="h-full w-full object-contain drop-shadow-2xl transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-x-5 bottom-5 bg-[#131921]/92 p-4 text-left backdrop-blur">
                  <p className="line-clamp-1 text-sm font-semibold text-white">{heroProduct.title}</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.18em] text-[#ffd814]">Oferta em destaque</p>
                </div>
              </Link>
            ) : (
              <div className="relative z-10 aspect-[4/5] w-full max-w-[360px] border border-white/15 bg-white/10" />
            )}

            <div className="absolute right-0 top-5 z-20 hidden w-28 gap-3 lg:grid">
              {heroGallery.map((product) => (
                <Link
                  key={product.id}
                  to={`/products/${product.id}`}
                  className="flex aspect-square items-center justify-center border border-white/20 bg-white p-3 shadow-xl shadow-black/20 transition hover:-translate-y-1"
                  aria-label={`Ver produto ${product.title}`}
                >
                  <img src={product.image} alt={product.title} className="h-full w-full object-contain" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {animatedDeals.length > 0 ? (
        <section className="overflow-hidden bg-white p-4 shadow-sm">
          <div className="mb-3 flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#c7511f]">Vitrine em movimento</p>
              <h2 className="text-xl font-bold text-slate-950">Ofertas passando agora</h2>
            </div>
            <Link to="/catalog?sort=discount" className="hidden text-sm font-semibold text-[#007185] hover:text-[#c7511f] sm:inline">
              Ver todas
            </Link>
          </div>
          <div className="relative -mx-4 overflow-hidden px-4">
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent" />
            <div className="deal-marquee flex w-max gap-4 py-2">
              {animatedDeals.map((product, index) => (
                <Link
                  key={`${product.id}-${index}`}
                  to={`/products/${product.id}`}
                  className="w-40 shrink-0 border border-slate-200 bg-white p-3 transition hover:border-[#f3a847] hover:shadow-md"
                >
                  <div className="flex h-28 items-center justify-center bg-white">
                    <img src={product.image} alt={product.title} className="h-full w-full object-contain" loading="lazy" />
                  </div>
                  <p className="mt-3 line-clamp-2 text-xs font-medium text-[#007185]">{product.title}</p>
                  <p className="mt-2 text-sm font-bold text-slate-950">Oferta relâmpago</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="grid gap-4 md:grid-cols-3">
        {marketplaceHighlights.map((item) => (
          <Link key={item.title} to={item.to} className="bg-white p-5 shadow-sm transition hover:shadow-md">
            <h2 className="text-xl font-bold text-slate-950">{item.title}</h2>
            <p className="mt-2 text-sm text-slate-600">{item.text}</p>
            <span className="mt-5 inline-flex text-sm font-semibold text-[#007185] hover:text-[#c7511f]">
              Ver agora
            </span>
          </Link>
        ))}
      </section>

      <section>
        <SectionHeader title="Categorias" subtitle="Explore por departamento" />
        <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-4">
          {(categoriesQuery.data ?? []).map((category) => (
            <Link
              key={category}
              to={`/catalog?category=${encodeURIComponent(category)}`}
              className="group overflow-hidden border border-slate-200 bg-white p-5 text-sm font-semibold capitalize shadow-sm transition hover:shadow-md"
            >
              <span className="mb-6 block h-1.5 w-10 bg-[#ffd814] transition group-hover:w-16" />
              <span className="flex items-center justify-between gap-3">
                {category}
                <ArrowRight className="h-4 w-4 text-[#007185] transition group-hover:translate-x-1 group-hover:text-[#c7511f]" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <SectionHeader title="Produtos em destaque" subtitle="Curadoria premium da semana" />
        {productsQuery.isLoading ? (
          <ProductGridSkeleton />
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      <section className="overflow-hidden bg-white p-8 text-slate-950 shadow-sm">
        <div className="grid gap-6 md:grid-cols-[0.85fr_1.15fr] md:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#c7511f]">Seleção limitada</p>
            <h2 className="mt-3 text-3xl font-black leading-tight sm:text-4xl">Ofertas rápidas para completar seu carrinho.</h2>
          </div>
          <p className="max-w-2xl text-sm leading-6 text-slate-700 md:justify-self-end">
            Até 40% OFF nos produtos selecionados, com frete rastreado e checkout protegido para fechar a compra sem fricção.
          </p>
        </div>
      </section>

      <section>
        <SectionHeader title="Mais vendidos" subtitle="Produtos favoritos dos clientes" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <Newsletter />
    </div>
  )
}
