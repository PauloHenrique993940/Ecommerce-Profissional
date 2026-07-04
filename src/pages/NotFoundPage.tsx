import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/Button'

export const NotFoundPage = () => (
  <section className="mx-auto mt-10 max-w-xl text-center">
    <h1 className="text-4xl font-black">404</h1>
    <p className="mt-2 text-slate-500">A página não foi encontrada.</p>
    <Link to="/">
      <Button className="mt-4">Voltar para Home</Button>
    </Link>
  </section>
)
