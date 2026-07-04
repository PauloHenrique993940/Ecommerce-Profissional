import toast from 'react-hot-toast'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'

export const ForgotPasswordPage = () => (
  <section className="mx-auto max-w-md rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-900">
    <h1 className="text-2xl font-bold">Recuperar senha</h1>
    <p className="mt-1 text-sm text-slate-500">Enviaremos um link para redefinir sua senha.</p>
    <form
      className="mt-4 space-y-3"
      onSubmit={(event) => {
        event.preventDefault()
        toast.success('Email de recuperação enviado.')
      }}
    >
      <Input type="email" placeholder="Email" required />
      <Button className="w-full">Enviar link</Button>
    </form>
  </section>
)
