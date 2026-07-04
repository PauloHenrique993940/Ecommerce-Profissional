import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'

export const AdminCategoriesPage = () => {
  const [categories, setCategories] = useState(['electronics', 'jewelery', "men's clothing"])
  const [draft, setDraft] = useState('')

  return (
    <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900">
      <h1 className="text-2xl font-bold">CRUD de Categorias</h1>
      <div className="flex gap-2">
        <Input value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Nova categoria" />
        <Button
          onClick={() => {
            if (draft.trim()) {
              setCategories((prev) => [draft.toLowerCase(), ...prev])
              setDraft('')
            }
          }}
        >
          Adicionar
        </Button>
      </div>
      <ul className="space-y-2">
        {categories.map((category) => (
          <li key={category} className="flex items-center justify-between rounded-xl border border-slate-200 p-2 dark:border-slate-700">
            <span className="capitalize">{category}</span>
            <Button variant="secondary" onClick={() => setCategories((prev) => prev.filter((item) => item !== category))}>
              Remover
            </Button>
          </li>
        ))}
      </ul>
    </section>
  )
}
