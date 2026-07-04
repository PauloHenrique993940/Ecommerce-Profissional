import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/Button'

export const CheckoutCancelPage = () => (
  <section className="mx-auto max-w-xl rounded-2xl border border-amber-300 bg-amber-50 p-8 text-center dark:border-amber-700 dark:bg-amber-950">
    <h1 className="text-3xl font-black">Pagamento cancelado</h1>
    <p className="mt-2 text-sm">Você pode revisar o carrinho e tentar novamente.</p>
    <Link to="/cart">
      <Button className="mt-4">Voltar ao carrinho</Button>
    </Link>
  </section>
)
