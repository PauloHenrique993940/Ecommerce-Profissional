import { useState, type FormEvent } from 'react'
import toast from 'react-hot-toast'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'

export const Newsletter = () => {
  const [email, setEmail] = useState('')

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    toast.success('Newsletter cadastrada com sucesso!')
    setEmail('')
  }

  return (
    <section className="glass rounded-3xl border border-slate-200/80 p-8 dark:border-slate-700">
      <h3 className="text-xl font-bold">Receba ofertas exclusivas</h3>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
        Assine a newsletter e fique por dentro dos lançamentos.
      </p>
      <form className="mt-4 flex flex-col gap-3 sm:flex-row" onSubmit={handleSubmit}>
        <Input
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
          placeholder="seu@email.com"
          aria-label="Email para newsletter"
        />
        <Button type="submit">Assinar</Button>
      </form>
    </section>
  )
}
