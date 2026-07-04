# Lumina Market - E-commerce Profissional

Projeto front-end de e-commerce completo, moderno e escalável com React 19 + TypeScript + Vite.

## Stack

- React 19 + TypeScript
- Vite
- Redux Toolkit + Redux Persist
- React Router DOM
- Tailwind CSS
- Axios
- Stripe Checkout
- React Hook Form + Zod
- TanStack Query
- Lucide React
- ESLint + Prettier

## Funcionalidades implementadas

- Home com banner, categorias, produtos em destaque, promoções, best sellers, newsletter e footer
- Catálogo responsivo com busca inteligente, sugestões, filtros, ordenação, skeleton e paginação incremental
- Página de produto com zoom em hover, especificações, avaliações e relacionados
- Carrinho com persistência, cupom, frete, subtotal e total
- Checkout com validação Zod + Stripe Checkout
- Autenticação mock com JWT fake e rotas protegidas
- Perfil com edição, histórico de pedidos e favoritos
- Painel administrativo com dashboard e CRUDs (mock)
- Dark mode, breadcrumbs, toast notifications e Error Boundary

## Estrutura

```txt
src/
  components/
  pages/
  layouts/
  hooks/
  services/
  store/
  features/
  types/
  utils/
  routes/
  assets/
  contexts/
```

## API

- Fonte atual: FakeStore API
- Camada de serviços em `src/services` para troca fácil por API própria

## Variáveis de ambiente

```env
VITE_API_BASE_URL=https://fakestoreapi.com
VITE_STRIPE_PUBLIC_KEY=pk_test_xxxxxxxxxxxxxxxxx
VITE_STRIPE_CHECKOUT_URL=https://buy.stripe.com/test_xxxxxxxxxxxxxxxxx
```

## Instalação

```bash
npm install
npm run dev
```

## Scripts

```bash
npm run lint
npm run build
npm run preview
```

## Deploy na Vercel

1. Subir o projeto para GitHub
2. Importar na Vercel
3. Configurar variáveis `VITE_*`
4. Build command: `npm run build`
5. Output: `dist`
