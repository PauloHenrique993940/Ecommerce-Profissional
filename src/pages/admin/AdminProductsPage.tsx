import { useMemo, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { productsService } from '@/services/products.service'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { formatCurrency } from '@/utils/currency'
import { QUERY_KEYS } from '@/utils/constants'

export const AdminProductsPage = () => {
  const productsQuery = useQuery({
    queryKey: [QUERY_KEYS.products],
    queryFn: productsService.getProducts,
  })
  const [draftTitle, setDraftTitle] = useState('')
  const [items, setItems] = useState<string[]>([])
  const products = useMemo(
    () => [...(productsQuery.data ?? [])].slice(0, 8).map((item) => item.title),
    [productsQuery.data],
  )

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">CRUD de Produtos</h1>
      <section className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900">
        <div className="mb-3 flex gap-2">
          <Input
            value={draftTitle}
            onChange={(event) => setDraftTitle(event.target.value)}
            placeholder="Novo produto (mock)"
          />
          <Button
            onClick={() => {
              if (draftTitle.trim()) {
                setItems((prev) => [draftTitle, ...prev])
                setDraftTitle('')
              }
            }}
          >
            Criar
          </Button>
        </div>
        <ul className="space-y-2">
          {items.map((item) => (
            <li
              key={item}
              className="flex items-center justify-between rounded-xl border border-slate-200 p-2 dark:border-slate-700"
            >
              <span>{item}</span>
              <Button variant="secondary" onClick={() => setItems((prev) => prev.filter((row) => row !== item))}>
                Excluir
              </Button>
            </li>
          ))}
        </ul>
      </section>
      <section className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900">
        <h2 className="mb-3 text-lg font-semibold">Produtos da API</h2>
        <ul className="space-y-2 text-sm">
          {(productsQuery.data ?? []).slice(0, 6).map((item) => (
            <li key={item.id} className="flex justify-between rounded-lg border border-slate-200 p-2 dark:border-slate-700">
              <span className="line-clamp-1">{item.title}</span>
              <span>{formatCurrency(item.price)}</span>
            </li>
          ))}
          {products.length === 0 ? <li>Carregando...</li> : null}
        </ul>
      </section>
    </div>
  )
}
