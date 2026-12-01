// Cupons exibidos no carrinho. `variant` define ícone e cor do card (ver CouponCard).
// Ordem = ordem do carrossel.
export const cartCoupons = [
  { id: 'primeiro-pedido', variant: 'firstOrder',    value: '5,00', label: 'no primeiro pedido' },
  { id: 'pix',             variant: 'pix',           value: '5,00', label: 'pagando com Pix' },
  { id: 'cashback',        variant: 'cashback',      value: '5,00' },
  { id: 'codigo',          variant: 'code' },
  { id: 'no-pedido',       variant: 'generic',       value: '5,00', label: 'no pedido' },
  { id: 'na-entrega',      variant: 'generic',       value: '5,00', label: 'na entrega' },
  { id: 'regioes',         variant: 'generic',       value: '5,00', label: 'em certas regiões' },
  { id: 'pagando-agora',   variant: 'generic',       value: '5,00', label: 'pagando agora' },
  { id: 'cartao-carteiras', variant: 'generic',      value: '5,00', label: 'cartão ou carteiras' },
  { id: 'pix-carteiras',   variant: 'generic',       value: '5,00', label: 'Pix ou carteiras' },
  { id: 'pix-cartao',      variant: 'generic',       value: '5,00', label: 'Pix ou cartão' },
  { id: 'cartao-online',   variant: 'card',          value: '5,00', label: 'cartão online' },
  { id: 'carteiras',       variant: 'wallet',        value: '5,00', label: 'carteiras digitais' },
]
