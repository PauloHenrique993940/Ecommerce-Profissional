import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'

type UserRow = { id: string; name: string; email: string; role: 'customer' | 'admin' }

export const AdminUsersPage = () => {
  const [users, setUsers] = useState<UserRow[]>([
    { id: crypto.randomUUID(), name: 'Paulo Admin', email: 'admin@store.com', role: 'admin' },
    { id: crypto.randomUUID(), name: 'Maria Cliente', email: 'maria@email.com', role: 'customer' },
  ])
  const [draftName, setDraftName] = useState('')
  const [draftEmail, setDraftEmail] = useState('')

  return (
    <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900">
      <h1 className="text-2xl font-bold">CRUD de Usuários</h1>
      <div className="grid gap-2 md:grid-cols-3">
        <Input value={draftName} onChange={(event) => setDraftName(event.target.value)} placeholder="Nome" />
        <Input value={draftEmail} onChange={(event) => setDraftEmail(event.target.value)} placeholder="Email" />
        <Button
          onClick={() => {
            if (draftName.trim() && draftEmail.trim()) {
              setUsers((prev) => [
                ...prev,
                { id: crypto.randomUUID(), name: draftName, email: draftEmail, role: 'customer' },
              ])
              setDraftName('')
              setDraftEmail('')
            }
          }}
        >
          Criar usuário
        </Button>
      </div>
      <ul className="space-y-2">
        {users.map((user) => (
          <li key={user.id} className="flex items-center justify-between rounded-xl border border-slate-200 p-2 dark:border-slate-700">
            <div>
              <p className="font-medium">{user.name}</p>
              <p className="text-xs text-slate-500">{user.email}</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-slate-100 px-2 py-1 text-xs capitalize dark:bg-slate-800">{user.role}</span>
              <Button variant="secondary" onClick={() => setUsers((prev) => prev.filter((item) => item.id !== user.id))}>
                Excluir
              </Button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
