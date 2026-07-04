import { memo } from 'react'
import { Heart, ShoppingCart, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { addToCart } from '@/features/cart/cartSlice'
import { toggleFavorite } from '@/features/favorites/favoritesSlice'
import type { Product } from '@/types'
import { formatCurrency } from '@/utils/currency'
import { cn } from '@/utils/cn'

export const ProductCard = memo(({ product }: { product: Product }) => {
  const dispatch = useAppDispatch()
  const favoriteIds = useAppSelector((state) => state.favorites.ids)
  const isFavorite = favoriteIds.includes(product.id)

  return (
    <article className="group flex h-full flex-col overflow-hidden border border-slate-200 bg-white p-3 shadow-sm transition hover:shadow-lg">
      <Link to={`/products/${product.id}`} aria-label={`Ver produto ${product.title}`}>
        <div className="relative mb-3 h-52 overflow-hidden bg-white p-4">
          <img
            src={product.image}
            alt={product.title}
            className="h-full w-full object-contain transition duration-500 group-hover:scale-105"
            loading="lazy"
          />
        </div>
      </Link>
      <div className="flex flex-1 flex-col space-y-2">
        <p className="line-clamp-2 text-sm font-medium leading-5 text-[#007185] group-hover:text-[#c7511f]">{product.title}</p>
        <div className="flex items-center gap-1 text-xs text-[#007185]">
          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
          <span>{product.rating.rate.toFixed(1)}</span>
          <span>({product.rating.count})</span>
        </div>
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[11px] text-slate-500">à vista</p>
            <p className="text-2xl font-medium text-slate-950">{formatCurrency(product.price)}</p>
            <p className="text-xs text-slate-500">Frete grátis em compras selecionadas</p>
          </div>
          <button
            type="button"
            className={cn(
              'rounded-full p-2 transition',
              isFavorite ? 'bg-pink-100 text-pink-600' : 'text-slate-500 hover:bg-slate-100',
            )}
            aria-label="Adicionar aos favoritos"
            onClick={() => dispatch(toggleFavorite(product.id))}
          >
            <Heart className={cn('h-4 w-4', isFavorite && 'fill-current')} />
          </button>
        </div>
        <Button className="mt-auto w-full rounded-full" onClick={() => dispatch(addToCart({ product }))}>
          <ShoppingCart className="mr-2 inline h-4 w-4" />
          Adicionar ao carrinho
        </Button>
      </div>
    </article>
  )
})
