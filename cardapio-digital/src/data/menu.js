// Dados da Home — fiel ao frame CDLIB (Fast Burguer)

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
    bg: '#73419A', // Cashback Default
    icon: 'image',
  },
  {
    id: 'desconto-entrega',
    value: 'R$ 5,00 de desconto',
    caption: 'na entrega · pedido mín. R$ 30,00',
    image: '/img/cupom-entrega.png',
    bg: '#52A449', // Success Default
    icon: 'image',
  },
  {
    id: 'cupom-pix',
    value: '5% de desconto',
    caption: 'pagando o pedido com Pix',
    image: '/icons/pix.svg',
    bg: '#37B4AA', // Pix Default
    icon: 'pix',
  },
]

export const productDetail = {
  id: 'cheeseburguer',
  name: 'Cheeseburguer',
  description: 'Hambúrguer artesanal bem servido, queijo derretido, molho mais que especial e pão super macio.',
  image: '/img/cheeseburguer.png',
  price: '45,90',
  oldPrice: '55,90',
  discount: '17',
  cashback: '5',
  cashbackValue: '5,90',
  optionGroups: [
    {
      id: 'molho',
      name: 'Escolha o molho',
      subtitle: 'Escolha de 1 a 2 itens',
      required: true,
      min: 1,
      max: 2,
      options: [
        {
          id: 'mostarda',
          name: 'Mostarda e mel',
          description: 'Molho agridoce de mostarda com mel, perfeito para acompanhar.',
          price: '3,00',
          image: '/img/molho-mostarda.png',
        },
        {
          id: 'baconese',
          name: 'Baconese',
          description: 'Molho cremoso com sabor defumado de bacon.',
          price: '3,00',
          image: '/img/molho-baconese.png',
        },
        {
          id: 'maionese',
          name: 'Maionese verde',
          description: 'Maionese temperada com ervas frescas e toque cítrico.',
          price: '3,00',
          image: '/img/molho-maionese.png',
        },
      ],
    },
  ],
}

export const tabs = [
  { id: 'hamburguers', label: 'Hamburguers' },
  { id: 'porcoes',     label: 'Porções' },
  { id: 'bebidas',     label: 'Bebidas' },
  { id: 'sobremesas',  label: 'Sobremesas' },
]

export const sections = [
  {
    id: 'hamburguers',
    title: 'Hamburguers',
    products: [
      {
        id: 'cheeseburguer',
        name: 'Cheeseburguer',
        description: 'Hambúrguer artesanal, queijo derretido',
        price: '32,00',
        oldPrice: '39,00',
        discount: '25',
        cashback: '5',
        image: '/img/cheeseburguer.png',
      },
      {
        id: 'burguer-salada',
        name: 'Burguer Salada',
        description: 'Hambúrguer suculento com alface, tomate e cebola',
        price: '25,00',
        cashback: '5',
        image: '/img/burguer-salada.png',
      },
      {
        id: 'burguer-bacon',
        name: 'Burguer Bacon',
        description: 'Hambúrguer com bacon crocante e queijo',
        price: '32,00',
        cashback: '5',
        image: '/img/burguer-bacon.png',
      },
      {
        id: 'burguer-picles',
        name: 'Burguer Pícles',
        description: 'Hambúrguer com picles em fatias, queijo e molho',
        price: '22,95',
        oldPrice: '27,00',
        discount: '25',
        cashback: '5',
        image: '/img/burguer-picles.png',
      },
    ],
  },
  {
    id: 'porcoes',
    title: 'Batata frita',
    products: [
      {
        id: 'batata-single',
        name: 'Batata single',
        description: 'Porção individual de batatas fritas crocantes',
        price: '11,80',
        cashback: '5',
        image: '/img/batata.png',
      },
      {
        id: 'batata-double',
        name: 'Batata-double',
        description: 'Porção dupla de batatas fritas crocantes',
        price: '21,60',
        oldPrice: '24,00',
        discount: '25',
        cashback: '5',
        image: '/img/batata-double.png',
      },
    ],
  },
  {
    id: 'bebidas',
    title: 'Bebidas',
    products: [
      {
        id: 'coca-cola',
        name: 'Coca-Cola 350ml',
        price: '5,00',
        cashback: '5',
        image: '/img/coca.png',
      },
      {
        id: 'fanta',
        name: 'Fanta 350ml',
        price: '7,00',
        cashback: '5',
        image: '/img/fanta.png',
      },
      {
        id: 'sprite',
        name: 'Sprite 350ml',
        price: '6,30',
        oldPrice: '7,00',
        discount: '25',
        cashback: '5',
        image: '/img/sprite.png',
      },
    ],
  },
]

// Helpers de preço (string "45,90" <-> número)
export const parseBRL = (s) =>
  typeof s === 'number' ? s : parseFloat(String(s).replace('.', '').replace(',', '.')) || 0
export const formatBRL = (n) => n.toFixed(2).replace('.', ',')

// ----- Checkout -----
export const CONVENIENCE_FEE = 0.99
export const CASHBACK_BALANCE = 5.0

export const deliveryOptions = [
  { id: 'cadastrar', icon: 'home', title: 'Cadastrar novo endereço', subtitle: '30 - 45 min', fee: 5.0, kind: 'delivery' },
  { id: 'buscar', icon: 'store', title: 'Buscar o pedido', subtitle: 'Grátis', subtitleGreen: true, time: '10 - 15 min', fee: 0, kind: 'pickup' },
  { id: 'local', icon: 'utensils', title: 'Consumir no local', subtitle: null, time: '10 - 15 min', fee: 0, kind: 'local' },
]

export const bairros = [
  'Centro', 'Jardim Europa', 'Vila Nova', 'Boa Vista',
  'Santa Clara', 'Parque das Flores', 'Alto da Colina', 'Bela Vista',
]
export const ADDRESS_CITY = 'Campinas - SP'

export const savedAddresses = [
  { id: 'casa', icon: 'home', title: 'Casa', subtitle: 'Rua São Lucas, 123. Centro, Porto Alegre - RS', time: '30 - 45 min', fee: 5.0, kind: 'address' },
]

export const onlinePayments = [
  { id: 'pix', name: 'Pix', desc: 'Pague agora', icon: '/icons/pix.svg', fast: true, online: true },
  { id: 'nupay', name: 'NuPay', desc: 'Pague agora', icon: '/icons/nubank.svg', online: true },
  { id: 'gpay', name: 'Google Pay', desc: 'Pague agora', icon: '/icons/gpay.svg', online: true },
  { id: 'applepay', name: 'Apple Pay', desc: 'Pague agora', icon: '/icons/applepay.svg', online: true },
  { id: 'ifood', name: 'Pagar com iFood', desc: 'Pague com a sua conta no aplicativo', icon: '/icons/pagarcomifood.svg', online: true },
]

export const onDeliveryPayments = [
  { id: 'dinheiro', name: 'Dinheiro', online: false },
  { id: 'cartao', name: 'Cartão', online: false },
]

export const cardBrands = ['Mastercard', 'Visa', 'Elo', 'American Express', 'Discover', 'Banrisul', 'Hipercard', 'Green card']

// Produtos populares ("Peça também" / carrinho vazio)
export const popularProductIds = ['coca-cola', 'batata-single', 'sprite', 'fanta']
export const getPopularProducts = () => {
  const all = sections.flatMap((s) => s.products)
  return popularProductIds.map((id) => all.find((p) => p.id === id)).filter(Boolean)
}
