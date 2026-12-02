// Pedidos anteriores do cliente, usados na seção "Peça de novo" da home.
// Cada item aponta para um produto do cardápio (sections) pelo id.
export const reorders = [
  {
    id: 'pedido-91',
    items: [
      { productId: 'cheeseburguer', qty: 1 },
      { productId: 'batata-single', qty: 1 },
      { productId: 'coca-cola', qty: 1 },
    ],
  },
  {
    id: 'pedido-88',
    items: [
      { productId: 'coca-cola', qty: 1 },
      { productId: 'cheeseburguer', qty: 1 },
      { productId: 'batata-single', qty: 1 },
      { productId: 'sprite', qty: 1 },
      { productId: 'burguer-bacon', qty: 1 },
    ],
  },
  {
    id: 'pedido-85',
    items: [
      { productId: 'cheeseburguer', qty: 2 },
      { productId: 'coca-cola', qty: 2 },
    ],
  },
  {
    id: 'pedido-80',
    items: [{ productId: 'burguer-salada', qty: 1 }],
  },
]
