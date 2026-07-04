import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { registerAsync } from '@/features/auth/authSlice'
import { useAppDispatch } from '@/store/hooks'

const schema = z.object({
  name: z.string().min(3, 'Nome obrigatório'),
  email: z.string().email('Email inválido'),
  password: z.string().min(6, 'Mínimo 6 caracteres'),
})

type RegisterForm = z.infer<typeof schema>

export const RegisterPage = () => {
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const { register, handleSubmit, formState } = useForm<RegisterForm>({
    resolver: zodResolver(schema),
  })

  const onSubmit = async (data: RegisterForm) => {
    await dispatch(registerAsync(data))
    navigate('/')
  }

  return (
    <section className="mx-auto max-w-md rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-900">
      <h1 className="text-2xl font-bold">Cadastro</h1>
      <form className="mt-4 space-y-3" onSubmit={handleSubmit(onSubmit)}>
        <Input placeholder="Nome completo" {...register('name')} />
        <p className="text-xs text-red-500">{formState.errors.name?.message}</p>
        <Input placeholder="Email" {...register('email')} />
        <p className="text-xs text-red-500">{formState.errors.email?.message}</p>
        <Input type="password" placeholder="Senha" {...register('password')} />
        <p className="text-xs text-red-500">{formState.errors.password?.message}</p>
        <Button className="w-full">Criar conta</Button>
      </form>
      <p className="mt-3 text-xs">
        Já possui conta?{' '}
        <Link to="/login" className="text-blue-600">
          Entrar
        </Link>
      </p>
    </section>
  )
}
