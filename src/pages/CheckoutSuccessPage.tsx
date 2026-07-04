import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/Button'

export const CheckoutSuccessPage = () => (
  <section className="mx-auto max-w-xl rounded-2xl border border-green-300 bg-green-50 p-8 text-center dark:border-green-700 dark:bg-green-950">
    <h1 className="text-3xl font-black">Pagamento confirmado!</h1>
    <p className="mt-2 text-sm">Seu pedido foi processado com sucesso.</p>
    <Link to="/profile/orders">
      <Button className="mt-4">Ver meus pedidos</Button>
    </Link>
  </section>
)
