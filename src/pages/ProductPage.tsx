import { useMemo, useState } from 'react'
import { Share2, Star } from 'lucide-react'
import { useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import { Button } from '@/components/ui/Button'
import { ProductGridSkeleton } from '@/components/product/ProductGridSkeleton'
import { ProductCard } from '@/components/product/ProductCard'
import { productsService } from '@/services/products.service'
import { QUERY_KEYS } from '@/utils/constants'
import { formatCurrency } from '@/utils/currency'
import { useAppDispatch } from '@/store/hooks'
import { addToCart } from '@/features/cart/cartSlice'

export const ProductPage = () => {
  const { productId } = useParams()
  const dispatch = useAppDispatch()
  const [quantity, setQuantity] = useState(1)

  const productQuery = useQuery({
    queryKey: [QUERY_KEYS.product, productId],
    queryFn: () => productsService.getProductById(Number(productId)),
    enabled: Boolean(productId),
  })

  const relatedQuery = useQuery({
    queryKey: [QUERY_KEYS.products],
    queryFn: productsService.getProducts,
  })

  const related = useMemo(() => {
    if (!productQuery.data) return []
    return (relatedQuery.data ?? [])
      .filter((item) => item.category === productQuery.data?.category && item.id !== productQuery.data.id)
      .slice(0, 4)
  }, [relatedQuery.data, productQuery.data])

  if (productQuery.isLoading || !productQuery.data) return <ProductGridSkeleton />

  const product = productQuery.data
  return (
    <div className="space-y-10">
      <section className="grid gap-8 rounded-3xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-900 lg:grid-cols-2">
        <div className="group relative overflow-hidden rounded-2xl bg-slate-100 p-6 dark:bg-slate-800">
          <img
            src={product.image}
            alt={product.title}
            className="mx-auto h-[380px] object-contain transition duration-500 group-hover:scale-110"
          />
        </div>
        <div className="space-y-4">
          <h1 className="text-3xl font-black">{product.title}</h1>
          <div className="flex items-center gap-2 text-sm">
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
            <span>{product.rating.rate}</span>
            <span className="text-slate-500">({product.rating.count} avaliações)</span>
          </div>
          <p className="text-2xl font-bold text-blue-600">{formatCurrency(product.price)}</p>
          <p className="text-sm text-slate-600 dark:text-slate-300">{product.description}</p>
          <div className="rounded-xl border border-slate-200 p-4 text-sm dark:border-slate-700">
            <h3 className="font-semibold">Especificações</h3>
            <p className="mt-1">Marca: {product.brand}</p>
            <p>Categoria: {product.category}</p>
            <p>Estoque: {product.stock}</p>
          </div>
          <div className="flex items-center gap-3">
            <input
              type="number"
              min={1}
              value={quantity}
              onChange={(event) => setQuantity(Number(event.target.value))}
              className="w-20 rounded-xl border border-slate-200 px-3 py-2 dark:border-slate-700 dark:bg-slate-900"
              aria-label="Quantidade"
            />
            <Button onClick={() => dispatch(addToCart({ product, quantity }))}>Adicionar ao carrinho</Button>
            <Button variant="secondary" onClick={() => dispatch(addToCart({ product, quantity: 1 }))}>
              Comprar
            </Button>
            <Button
              variant="ghost"
              onClick={async () => {
                if (navigator.share) {
                  await navigator.share({ title: product.title, url: window.location.href })
                } else {
                  await navigator.clipboard.writeText(window.location.href)
                  toast.success('Link copiado para área de transferência.')
                }
              }}
            >
              <Share2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-xl font-bold">Produtos relacionados</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </div>
  )
}
