export const Footer = () => (
  <footer className="mt-10 border-t border-[#3a4553] bg-[#232f3e] py-10 text-white">
    <div className="mx-auto grid max-w-7xl gap-8 px-4 md:grid-cols-4">
      <div>
        <h4 className="font-bold">Lumina Market</h4>
        <p className="mt-2 text-sm text-stone-300">Curadoria moderna para compras simples, seguras e brilhantes.</p>
      </div>
      <div>
        <h4 className="font-semibold">Institucional</h4>
        <ul className="mt-2 space-y-1 text-sm text-stone-300">
          <li>Sobre nós</li>
          <li>Trabalhe conosco</li>
          <li>Política de privacidade</li>
        </ul>
      </div>
      <div>
        <h4 className="font-semibold">Atendimento</h4>
        <ul className="mt-2 space-y-1 text-sm text-stone-300">
          <li>Central de ajuda</li>
          <li>Trocas e devoluções</li>
          <li>Contato</li>
        </ul>
      </div>
      <div>
        <h4 className="font-semibold">Formas de pagamento</h4>
        <p className="mt-2 text-sm text-stone-300">Cartão, Pix, Boleto e Stripe Checkout</p>
      </div>
    </div>
  </footer>
)
