import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { loginAsync } from '@/features/auth/authSlice'
import { useAppDispatch, useAppSelector } from '@/store/hooks'

const schema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(6, 'Mínimo 6 caracteres'),
})

type LoginForm = z.infer<typeof schema>

export const LoginPage = () => {
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const auth = useAppSelector((state) => state.auth)
  const { register, handleSubmit, formState } = useForm<LoginForm>({ resolver: zodResolver(schema) })

  const onSubmit = async (data: LoginForm) => {
    await dispatch(loginAsync(data))
    navigate('/')
  }

  return (
    <section className="mx-auto max-w-md rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-900">
      <h1 className="text-2xl font-bold">Login</h1>
      <p className="mt-1 text-xs text-slate-500">Use admin@store.com para acessar o painel administrativo.</p>
      <form className="mt-4 space-y-3" onSubmit={handleSubmit(onSubmit)}>
        <Input placeholder="Email" {...register('email')} />
        <p className="text-xs text-red-500">{formState.errors.email?.message}</p>
        <Input type="password" placeholder="Senha" {...register('password')} />
        <p className="text-xs text-red-500">{formState.errors.password?.message}</p>
        {auth.error ? <p className="text-xs text-red-500">{auth.error}</p> : null}
        <Button className="w-full" disabled={auth.loading}>
          Entrar
        </Button>
      </form>
      <div className="mt-3 flex justify-between text-xs">
        <Link to="/register" className="text-blue-600">
          Criar conta
        </Link>
        <Link to="/forgot-password" className="text-blue-600">
          Esqueci minha senha
        </Link>
      </div>
    </section>
  )
}
