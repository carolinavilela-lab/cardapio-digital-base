import { color } from '../theme/brands'

export const cupons = [
  {
    id: 'pix',
    icon: '/icons/pix.svg',
    iconBg: color('pix-subtle'),
    title: 'Desconto de R$ 5,00',
    subtitle: 'Pagando com Pix você ganha desconto',
    code: 'PRIMEIRACOMPRA',
    details: [
      'R$ 5,00 de desconto no pedido',
      'Uso limitado em 1x',
      'Pedido mínimo de R$ 45,00',
      'Com pagamento online Pix',
    ],
  },
  {
    id: 'nupay',
    icon: '/icons/nubank.svg',
    iconBg: color('nubank-light'),
    title: 'Desconto de R$ 5,00',
    subtitle: 'Pagando com NuPay você ganha desconto',
    code: 'NUPAY5',
    details: [
      'R$ 5,00 de desconto no pedido',
      'Uso limitado em 1x',
      'Pedido mínimo de R$ 45,00',
      'Com pagamento online NuPay',
    ],
  },
  {
    id: 'entrega',
    icon: null,
    iconBg: color('primary-light'),
    title: 'Desconto de R$ 5,00 na entrega',
    subtitle: 'Compre R$ 45,00 e ganhe desconto',
    code: 'FRETE5',
    details: [
      'R$ 5,00 de desconto na entrega',
      'Pedido mínimo de R$ 45,00',
      'Válido para qualquer forma de pagamento',
    ],
  },
]

export const regrasUso = [
  'Todas as compras acumulam créditos',
  'O desconto será aplicado na próxima compra',
  'Pedido mínimo de R$ 45,00',
  'Com pagamento online',
]

export const faq = [
  {
    q: 'Como resgatar meus créditos acumulados?',
    a: 'Ao finalizar o pedido, selecione a opção "Quero usar meu cashback" e o seu saldo será descontado do valor total do pedido. Atualmente, só é possível resgatar o valor total de saldo disponível.\n\nNão é possível combinar o resgate do Cashback com cupons em um mesmo pedido.',
  },
  {
    q: 'Como é calculado o valor de cashback?',
    a: 'O cashback é concedido por pedidos concluídos e é calculado em cima do valor do pedido após aplicação de cupom e excluindo frete.',
  },
  {
    q: 'Meus créditos podem expirar?',
    a: 'Seus créditos expiram ao passar a data de expiração exibida nesta página.',
  },
]

export const compreProdutos = [
  { name: 'Coca-Cola 350ml', price: 'R$ 9,00',  img: '/img/coca.png' },
  { name: 'Batata single',   price: 'R$ 32,00', img: '/img/batata.png', highlight: true },
  { name: 'Sprite 350ml',   price: 'R$ 6,30',  img: '/img/sprite.png' },
  { name: 'Fanta 350ml',    price: 'R$ 7,00',  img: '/img/fanta.png' },
]

export const paymentIcons = [
  { src: '/icons/pix.svg',           alt: 'Pix' },
  { src: '/icons/nubank.svg',        alt: 'NuPay' },
  { src: '/icons/gpay.svg',          alt: 'GPay' },
  { src: '/icons/applepay.svg',      alt: 'Apple Pay' },
  { src: '/icons/pagarcomifood.svg', alt: 'iFood' },
]
