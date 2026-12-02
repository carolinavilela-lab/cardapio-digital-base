export const CONVENIENCE_FEE = 0.99
export const CASHBACK_BALANCE = 5.0

export const deliveryOptions = [
  { id: 'cadastrar', icon: 'home',     title: 'Cadastrar novo endereço', subtitle: '30 - 45 min', fee: 5.0, kind: 'delivery' },
  { id: 'buscar',    icon: 'store',    title: 'Buscar o pedido', subtitle: 'Grátis', subtitleGreen: true, time: '10 - 15 min', fee: 0, kind: 'pickup' },
  { id: 'local',     icon: 'utensils', title: 'Consumir no local', subtitle: null, time: '10 - 15 min', fee: 0, kind: 'local' },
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
  { id: 'pix',      name: 'Pix',               desc: 'Pague com Pix',                 icon: '/icons/pix.svg',           fast: true, online: true },
  { id: 'nupay',    name: 'NuPay',             desc: 'Pague com app Nubank',          icon: '/icons/nubank.svg',        online: true },
  { id: 'applepay', name: 'Apple Pay',         desc: 'Pague com Apple Pay',           icon: '/icons/applepay.svg',      online: true },
  { id: 'credito',  name: 'Cartão de crédito', desc: 'Aceitamos as principais bandeiras', iconKind: 'card',          online: true },
  { id: 'gpay',     name: 'Google Pay',        desc: 'Pague com GPay',                icon: '/icons/gpay.svg',          online: true },
  { id: 'ifood',    name: 'Pagar com iFood',   desc: 'Pague com app iFood',           icon: '/icons/pagarcomifood.svg', online: true },
]

export const onDeliveryPayments = [
  { id: 'dinheiro', name: 'Dinheiro', online: false },
  { id: 'cartao',   name: 'Cartão',   online: false },
  { id: 'multi',    name: 'Usar mais de um pagamento', desc: 'Combinar formas de pagamento', online: false },
]

export const cardBrands = ['Mastercard', 'Visa', 'Elo', 'American Express', 'Discover', 'Banrisul', 'Hipercard', 'Green card']
