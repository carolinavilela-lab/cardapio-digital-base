import { color } from '../theme/brands'

export const restaurant = {
  name: 'Fast Burguer',
  status: 'Sempre aberto',
  minOrder: 'Pedido mín. R$ 30,00',
  cover: '/img/cover.png',
  logo: '/img/logo.png',
}

export const cashbackSlides = [
  {
    id: 'cashback',
    value: '3% cashback',
    caption: 'compre e ganhe após a entrega',
    image: '/img/cashback.png',
    bg: color('cashback'),
    icon: 'image',
  },
  {
    id: 'desconto-entrega',
    value: 'R$ 5,00 de desconto',
    caption: 'na entrega · pedido mín. R$ 30,00',
    image: '/img/cupom-entrega.png',
    bg: color('success'),
    icon: 'image',
  },
  {
    id: 'cupom-pix',
    value: '5% de desconto',
    caption: 'pagando o pedido com Pix',
    image: '/icons/pix.svg',
    bg: color('pix'),
    icon: 'pix',
  },
]
