export const mockRestaurant = {
  id: 'rest-1',
  name: 'Burger House',
  tagline: 'Os melhores hambúrgueres artesanais da cidade',
  logo: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=80&h=80&fit=crop&crop=center',
  coverImage: 'https://images.unsplash.com/photo-1561758033-d89a0ad7d887?w=800&h=400&fit=crop',
  rating: 4.8,
  reviews: 245,
  deliveryTime: '30–45 min',
  minimumOrder: 20,
}

export const mockPromos = [
  {
    id: 'promo-1',
    type: 'coupon',
    code: 'BURGER10',
    title: '10% OFF no primeiro pedido',
    description: 'Use o cupom e ganhe desconto',
    color: '#D1102D',
  },
  {
    id: 'promo-2',
    type: 'cashback',
    title: '5% de cashback',
    description: 'Ganhe cashback em todo pedido acima de R$ 40',
    color: '#73419A',
  },
]

export const mockCategories = [
  { id: 'cat-1', name: 'Sanduíches',       icon: '🍔', order: 1 },
  { id: 'cat-2', name: 'Acompanhamentos',  icon: '🍟', order: 2 },
  { id: 'cat-3', name: 'Bebidas',          icon: '🥤', order: 3 },
  { id: 'cat-4', name: 'Sobremesas',       icon: '🍰', order: 4 },
  { id: 'cat-5', name: 'Combos',           icon: '📦', order: 5 },
]

export const mockProducts = [
  // SANDUÍCHES
  {
    id: 'prod-1', categoryId: 'cat-1',
    name: 'Classic Burger',
    description: 'Hambúrguer artesanal 180g com queijo cheddar, alface americana, tomate e molho especial da casa',
    price: 28.00,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop',
    popular: true,
  },
  {
    id: 'prod-2', categoryId: 'cat-1',
    name: 'Bacon Deluxe',
    description: 'Double burger 2x120g com bacon crocante, queijo derretido e cebola caramelizada',
    price: 35.00,
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=400&h=300&fit=crop',
    popular: true,
  },
  {
    id: 'prod-3', categoryId: 'cat-1',
    name: 'Veggie Burger',
    description: 'Burger de grão-de-bico com abacate, alface crespa e molho vegano',
    price: 26.00,
    image: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?w=400&h=300&fit=crop',
    popular: false,
  },
  {
    id: 'prod-4', categoryId: 'cat-1',
    name: 'Smash Burger',
    description: 'Carne prensada artesanal, cebola suada e queijo americano derretido',
    price: 22.00,
    image: 'https://images.unsplash.com/photo-1587330979470-3595ac045ab0?w=400&h=300&fit=crop',
    popular: false,
  },
  {
    id: 'prod-5', categoryId: 'cat-1',
    name: 'Picanha Burger',
    description: 'Carne de picanha maturada 200g, cebola roxa grelhada e maionese artesanal',
    price: 38.00,
    image: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=400&h=300&fit=crop',
    popular: true,
  },
  // ACOMPANHAMENTOS
  {
    id: 'prod-6', categoryId: 'cat-2',
    name: 'Batata Frita',
    description: 'Batata frita crocante com sal grosso e tempero especial',
    price: 15.00,
    image: 'https://images.unsplash.com/photo-1573080496104-febdb46753f7?w=400&h=300&fit=crop',
    popular: false,
  },
  {
    id: 'prod-7', categoryId: 'cat-2',
    name: 'Anéis de Cebola',
    description: 'Anéis de cebola empanados e fritos na hora, com molho ranch',
    price: 18.00,
    image: 'https://images.unsplash.com/photo-1599599810694-b5ac4dd5fd86?w=400&h=300&fit=crop',
    popular: false,
  },
  // BEBIDAS
  {
    id: 'prod-9', categoryId: 'cat-3',
    name: 'Refrigerante Lata',
    description: 'Coca-Cola, Guaraná, Fanta ou Sprite gelado',
    price: 8.00,
    image: 'https://images.unsplash.com/photo-1554866585-a3ea3a7f2ba0?w=400&h=300&fit=crop',
    popular: false,
  },
  {
    id: 'prod-10', categoryId: 'cat-3',
    name: 'Suco Natural 400ml',
    description: 'Laranja, limão, maracujá ou abacaxi com hortelã',
    price: 10.00,
    image: 'https://images.unsplash.com/photo-1600271886742-f049cd1f2c94?w=400&h=300&fit=crop',
    popular: false,
  },
  {
    id: 'prod-11', categoryId: 'cat-3',
    name: 'Milkshake 400ml',
    description: 'Chocolate, morango, baunilha ou Ovomaltine',
    price: 14.00,
    image: 'https://images.unsplash.com/photo-1505252585461-04db1267ae5b?w=400&h=300&fit=crop',
    popular: true,
  },
  // SOBREMESAS
  {
    id: 'prod-13', categoryId: 'cat-4',
    name: 'Brownie com Sorvete',
    description: 'Brownie quente de chocolate com bola de sorvete de baunilha',
    price: 18.00,
    image: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=400&h=300&fit=crop',
    popular: true,
  },
  {
    id: 'prod-14', categoryId: 'cat-4',
    name: 'Cheesecake',
    description: 'Cheesecake artesanal com calda de frutas vermelhas',
    price: 16.00,
    image: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=400&h=300&fit=crop',
    popular: false,
  },
  {
    id: 'prod-18', categoryId: 'cat-4',
    name: 'Sundae',
    description: 'Sorvete cremoso com cobertura à sua escolha e granulado',
    price: 14.00,
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&h=300&fit=crop',
    popular: true,
  },
  {
    id: 'prod-19', categoryId: 'cat-4',
    name: 'Brigadeiro',
    description: 'Brigadeiro gourmet feito com chocolate belga e granulado',
    price: 8.00,
    image: 'https://images.unsplash.com/photo-1598119801410-3fb1b74e68f6?w=400&h=300&fit=crop',
    popular: false,
  },
  {
    id: 'prod-20', categoryId: 'cat-4',
    name: 'Donut',
    description: 'Donut artesanal fresquinho com cobertura e recheio especial',
    price: 12.00,
    image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400&h=300&fit=crop',
    popular: true,
  },
  {
    id: 'prod-21', categoryId: 'cat-4',
    name: 'Petit Gâteau',
    description: 'Bolo quente de chocolate com centro derretido, acompanha sorvete de creme',
    price: 22.00,
    image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=400&h=300&fit=crop',
    popular: true,
  },
  // COMBOS
  {
    id: 'prod-16', categoryId: 'cat-5',
    name: 'Combo Classic',
    description: 'Classic Burger + Batata Frita + Refrigerante Lata',
    price: 45.00,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop',
    popular: true,
  },
  {
    id: 'prod-17', categoryId: 'cat-5',
    name: 'Combo Premium',
    description: 'Picanha Burger + Batata Frita + Suco Natural + Sobremesa',
    price: 62.00,
    image: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=400&h=300&fit=crop',
    popular: true,
  },
]

export const mockOptionGroups = {
  'prod-1': [
    {
      id: 'og-1', name: 'Ponto da carne', required: true, min: 1, max: 1,
      options: [
        { id: 'o-1', name: 'Mal passado',    price: 0 },
        { id: 'o-2', name: 'Ao ponto',       price: 0 },
        { id: 'o-3', name: 'Bem passado',    price: 0 },
      ],
    },
    {
      id: 'og-2', name: 'Adicionais', required: false, min: 0, max: 5,
      options: [
        { id: 'o-4', name: 'Bacon extra',      price: 5.00 },
        { id: 'o-5', name: 'Queijo cheddar',   price: 3.00 },
        { id: 'o-6', name: 'Ovo frito',        price: 4.00 },
        { id: 'o-7', name: 'Cebola roxa',      price: 1.50 },
        { id: 'o-8', name: 'Maionese artesanal', price: 1.00 },
      ],
    },
  ],
  'prod-2': [
    {
      id: 'og-3', name: 'Ponto da carne', required: true, min: 1, max: 1,
      options: [
        { id: 'o-9',  name: 'Mal passado', price: 0 },
        { id: 'o-10', name: 'Ao ponto',    price: 0 },
        { id: 'o-11', name: 'Bem passado', price: 0 },
      ],
    },
    {
      id: 'og-4', name: 'Adicionais', required: false, min: 0, max: 5,
      options: [
        { id: 'o-12', name: 'Bacon extra',    price: 5.00 },
        { id: 'o-13', name: 'Queijo cheddar', price: 3.00 },
        { id: 'o-14', name: 'Ovo frito',      price: 4.00 },
      ],
    },
  ],
  'prod-5': [
    {
      id: 'og-5', name: 'Ponto da carne', required: true, min: 1, max: 1,
      options: [
        { id: 'o-15', name: 'Mal passado', price: 0 },
        { id: 'o-16', name: 'Ao ponto',    price: 0 },
        { id: 'o-17', name: 'Bem passado', price: 0 },
      ],
    },
  ],
  'prod-9': [
    {
      id: 'og-6', name: 'Sabor', required: true, min: 1, max: 1,
      options: [
        { id: 'o-18', name: 'Coca-Cola',  price: 0 },
        { id: 'o-19', name: 'Guaraná',    price: 0 },
        { id: 'o-20', name: 'Fanta Laranja', price: 0 },
        { id: 'o-21', name: 'Sprite',     price: 0 },
      ],
    },
  ],
  'prod-11': [
    {
      id: 'og-7', name: 'Sabor', required: true, min: 1, max: 1,
      options: [
        { id: 'o-22', name: 'Chocolate',  price: 0 },
        { id: 'o-23', name: 'Morango',    price: 0 },
        { id: 'o-24', name: 'Baunilha',   price: 0 },
        { id: 'o-25', name: 'Ovomaltine', price: 2.00 },
      ],
    },
  ],
  'prod-18': [
    {
      id: 'og-8', name: 'Escolha o sorvete', subtitle: 'Escolha 1 opção', required: true, min: 1, max: 1,
      options: [
        { id: 'o-26', name: 'Creme', description: 'Sorvete de creme tradicional', price: 0, image: 'https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=100&h=100&fit=crop' },
        { id: 'o-27', name: 'Chocolate', description: 'Sorvete de chocolate belga', price: 0, image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=100&h=100&fit=crop' },
        { id: 'o-28', name: 'Morango', description: 'Sorvete de morango natural', price: 0, image: 'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=100&h=100&fit=crop' },
      ],
    },
    {
      id: 'og-9', name: 'Escolha a cobertura', subtitle: 'Escolha 1 opção', required: true, min: 1, max: 1,
      options: [
        { id: 'o-29', name: 'Caramelo', description: 'Cobertura de caramelo cremoso', price: 0, image: 'https://images.unsplash.com/photo-1582176604856-e1931916dec0?w=100&h=100&fit=crop' },
        { id: 'o-30', name: 'Chocolate', description: 'Cobertura de chocolate meio amargo', price: 0, image: 'https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=100&h=100&fit=crop' },
        { id: 'o-31', name: 'Morango', description: 'Cobertura de morango com pedaços', price: 0, image: 'https://images.unsplash.com/photo-1488900128323-21503983a07e?w=100&h=100&fit=crop' },
      ],
    },
    {
      id: 'og-10', name: 'Adicionais', required: false, min: 0, max: 3,
      options: [
        { id: 'o-32', name: 'Granulado', description: 'Granulado de chocolate', price: 2.00, image: 'https://images.unsplash.com/photo-1558303092-66c88e4928a3?w=100&h=100&fit=crop' },
        { id: 'o-33', name: 'Chantilly', description: 'Chantilly fresco', price: 3.00, image: 'https://images.unsplash.com/photo-1488477304112-4944851de03d?w=100&h=100&fit=crop' },
        { id: 'o-34', name: 'Castanhas', description: 'Mix de castanhas trituradas', price: 4.00, image: 'https://images.unsplash.com/photo-1606890542531-d9ebb30a3a1f?w=100&h=100&fit=crop' },
      ],
    },
  ],
  'prod-19': [
    {
      id: 'og-11', name: 'Adicionais', required: false, min: 0, max: 3,
      options: [
        { id: 'o-35', name: 'Granulado extra', description: 'Porção extra de granulado', price: 1.50, image: 'https://images.unsplash.com/photo-1558303092-66c88e4928a3?w=100&h=100&fit=crop' },
        { id: 'o-36', name: 'Leite ninho', description: 'Cobertura de leite ninho', price: 2.00, image: 'https://images.unsplash.com/photo-1488477304112-4944851de03d?w=100&h=100&fit=crop' },
        { id: 'o-37', name: 'Nutella', description: 'Porção de Nutella', price: 4.00, image: 'https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=100&h=100&fit=crop' },
      ],
    },
  ],
  'prod-20': [
    {
      id: 'og-12', name: 'Escolha o sabor', subtitle: 'Escolha 1 opção', required: true, min: 1, max: 1,
      options: [
        { id: 'o-38', name: 'Tradicional', description: 'Donut clássico com açúcar e canela', price: 0, image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=100&h=100&fit=crop' },
        { id: 'o-39', name: 'Chocolate', description: 'Cobertura de chocolate com granulado', price: 0, image: 'https://images.unsplash.com/photo-1504830700003-bdf4fa2cb21c?w=100&h=100&fit=crop' },
        { id: 'o-40', name: 'Frutas vermelhas', description: 'Cobertura de frutas vermelhas com glacê', price: 0, image: 'https://images.unsplash.com/photo-1527904324834-3bda86da6771?w=100&h=100&fit=crop' },
      ],
    },
    {
      id: 'og-13', name: 'Adicionais', required: false, min: 0, max: 3,
      options: [
        { id: 'o-41', name: 'Cobertura extra', description: 'Porção adicional de cobertura', price: 3.00, image: 'https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=100&h=100&fit=crop' },
        { id: 'o-42', name: 'Recheio de doce de leite', description: 'Recheio cremoso de doce de leite', price: 4.00, image: 'https://images.unsplash.com/photo-1582176604856-e1931916dec0?w=100&h=100&fit=crop' },
      ],
    },
  ],
  'prod-21': [
    {
      id: 'og-14', name: 'Adicionais', required: false, min: 0, max: 3,
      options: [
        { id: 'o-43', name: 'Bola de sorvete extra', description: 'Sorvete de creme adicional', price: 5.00, image: 'https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=100&h=100&fit=crop' },
        { id: 'o-44', name: 'Calda de frutas vermelhas', description: 'Calda artesanal de frutas', price: 3.00, image: 'https://images.unsplash.com/photo-1488900128323-21503983a07e?w=100&h=100&fit=crop' },
        { id: 'o-45', name: 'Chantilly', description: 'Chantilly fresco', price: 3.00, image: 'https://images.unsplash.com/photo-1488477304112-4944851de03d?w=100&h=100&fit=crop' },
      ],
    },
  ],
}

export const mockDeliveryMethods = [
  { id: 'delivery', name: 'Entrega',          description: 'Receber no meu endereço', fee: 5.00, icon: '🛵' },
  { id: 'pickup',   name: 'Retirada',          description: 'Buscar no restaurante',   fee: 0,    icon: '🏪' },
  { id: 'local',    name: 'Consumir no local', description: 'Comer aqui mesmo',        fee: 0,    icon: '🪑' },
]

export const mockPaymentMethods = {
  online: [
    { id: 'pix',      name: 'Pix',              description: 'Aprovação instantânea'  },
    { id: 'nupay',    name: 'NuPay',            description: 'Cartão Nubank'          },
    { id: 'gpay',     name: 'Google Pay',       description: 'Rápido e seguro'        },
    { id: 'applepay', name: 'Apple Pay',        description: 'Com Face ID ou Touch ID' },
    { id: 'credit',   name: 'Cartão de crédito', description: 'Crédito online'        },
  ],
  onDelivery: [
    { id: 'debit', name: 'Cartão de débito', description: 'Na entrega' },
    { id: 'cash',  name: 'Dinheiro',         description: 'Troco se precisar' },
  ],
}

export const getProductsByCategory = (categoryId) =>
  mockProducts.filter((p) => p.categoryId === categoryId)

export const getProductById = (id) =>
  mockProducts.find((p) => p.id === id)

export const getOptionGroups = (productId) =>
  mockOptionGroups[productId] || []
