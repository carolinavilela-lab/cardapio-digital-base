// src/data/mockData.js
// Dados completos mockados para o projeto

export const mockRestaurant = {
  id: "rest-1",
  name: "Burger House",
  slug: "burger-house",
  logo: "🍔",
  coverImage: "https://images.unsplash.com/photo-1561758033-d89a0ad7d887?w=400",
  description: "Os melhores hambúrgueres artesanais da cidade",
  rating: 4.8,
  reviews: 245,
  deliveryTime: "30-45 min",
  minimumOrder: 20,
  address: "Rua Exemplo, 123 - São Paulo, SP",
  phone: "11 99999-9999",
};

export const mockCategories = [
  { id: "cat-1", name: "Sanduíches", icon: "🍔", order: 1 },
  { id: "cat-2", name: "Acompanhamentos", icon: "🍟", order: 2 },
  { id: "cat-3", name: "Bebidas", icon: "🥤", order: 3 },
  { id: "cat-4", name: "Sobremesas", icon: "🍰", order: 4 },
  { id: "cat-5", name: "Combos", icon: "📦", order: 5 },
];

export const mockExtras = {
  "cat-1": [ // Extras para sanduíches
    { id: "extra-1", name: "Bacon extra", price: 5.00 },
    { id: "extra-2", name: "Queijo cheddar", price: 3.00 },
    { id: "extra-3", name: "Ovo frito", price: 4.00 },
    { id: "extra-4", name: "Alface e tomate", price: 2.00 },
    { id: "extra-5", name: "Cebola roxa", price: 1.50 },
    { id: "extra-6", name: "Maionese caseira", price: 1.00 },
  ],
  "cat-2": [], // Sem extras para acompanhamentos
  "cat-3": [ // Extras para bebidas
    { id: "extra-7", name: "Gelo extra", price: 0 },
    { id: "extra-8", name: "Limão", price: 0 },
  ],
};

export const mockProducts = [
  // SANDUÍCHES
  {
    id: "prod-1",
    categoryId: "cat-1",
    name: "Classic Burger",
    description: "Hamburger artesanal com queijo cheddar, alface, tomate e molho especial",
    price: 28.00,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300",
    rating: 4.7,
    reviews: 125,
    popular: true,
  },
  {
    id: "prod-2",
    categoryId: "cat-1",
    name: "Bacon Deluxe",
    description: "Double burger com bacon crocante, queijo derretido e cebola caramelizada",
    price: 35.00,
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=300",
    rating: 4.9,
    reviews: 89,
    popular: true,
  },
  {
    id: "prod-3",
    categoryId: "cat-1",
    name: "Veggie Burger",
    description: "Burger de grão-de-bico com abacate, alface e molho vegano",
    price: 26.00,
    image: "https://images.unsplash.com/photo-1585238341710-4b6c6a9f3b12?w=300",
    rating: 4.5,
    reviews: 42,
    popular: false,
  },
  {
    id: "prod-4",
    categoryId: "cat-1",
    name: "Smash Burger",
    description: "Tradicional com carne prensada, cebola e queijo americano",
    price: 22.00,
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=300",
    rating: 4.6,
    reviews: 156,
    popular: false,
  },
  {
    id: "prod-5",
    categoryId: "cat-1",
    name: "Picanha Burger",
    description: "Feito com carne de picanha maturada, cebola roxa e maionese caseira",
    price: 38.00,
    image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=300",
    rating: 4.8,
    reviews: 67,
    popular: true,
  },

  // ACOMPANHAMENTOS
  {
    id: "prod-6",
    categoryId: "cat-2",
    name: "Batata Frita",
    description: "Batata crocante com sal e tempero especial",
    price: 15.00,
    image: "https://images.unsplash.com/photo-1573080496104-febdb46753f7?w=300",
    rating: 4.5,
    reviews: 203,
    popular: false,
  },
  {
    id: "prod-7",
    categoryId: "cat-2",
    name: "Anéis de Cebola",
    description: "Anéis de cebola empanados e fritos na hora",
    price: 18.00,
    image: "https://images.unsplash.com/photo-1599599810694-b5ac4dd5fd86?w=300",
    rating: 4.4,
    reviews: 87,
    popular: false,
  },
  {
    id: "prod-8",
    categoryId: "cat-2",
    name: "Batata Doce Frita",
    description: "Batata doce crocante com tempero de alecrim",
    price: 17.00,
    image: "https://images.unsplash.com/photo-1585238341710-4b6c6a9f3b12?w=300",
    rating: 4.6,
    reviews: 45,
    popular: false,
  },

  // BEBIDAS
  {
    id: "prod-9",
    categoryId: "cat-3",
    name: "Refrigerante",
    description: "Escolha seu refrigerante favorito",
    price: 8.00,
    image: "https://images.unsplash.com/photo-1554866585-a3ea3a7f2ba0?w=300",
    rating: 4.2,
    reviews: 312,
    popular: false,
  },
  {
    id: "prod-10",
    categoryId: "cat-3",
    name: "Suco Natural",
    description: "Suco natural feito na hora",
    price: 10.00,
    image: "https://images.unsplash.com/photo-1600271886742-f049cd1f2c94?w=300",
    rating: 4.7,
    reviews: 94,
    popular: false,
  },
  {
    id: "prod-11",
    categoryId: "cat-3",
    name: "Milkshake",
    description: "Milkshake cremoso em diversos sabores",
    price: 14.00,
    image: "https://images.unsplash.com/photo-1505252585461-04db1267ae5b?w=300",
    rating: 4.8,
    reviews: 178,
    popular: true,
  },
  {
    id: "prod-12",
    categoryId: "cat-3",
    name: "Água",
    description: "Água filtrada",
    price: 3.00,
    image: "https://images.unsplash.com/photo-1600788148660-25aeb89f2334?w=300",
    rating: 4.0,
    reviews: 89,
    popular: false,
  },

  // SOBREMESAS
  {
    id: "prod-13",
    categoryId: "cat-4",
    name: "Brownie com Sorvete",
    description: "Brownie quente com sorvete de baunilha derretendo",
    price: 18.00,
    image: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=300",
    rating: 4.9,
    reviews: 134,
    popular: true,
  },
  {
    id: "prod-14",
    categoryId: "cat-4",
    name: "Cheesecake",
    description: "Cheesecake caseiro com frutas vermelhas",
    price: 16.00,
    image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=300",
    rating: 4.7,
    reviews: 98,
    popular: false,
  },
  {
    id: "prod-15",
    categoryId: "cat-4",
    name: "Pavê",
    description: "Pavê de doce de leite com calda de chocolate",
    price: 14.00,
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=300",
    rating: 4.6,
    reviews: 76,
    popular: false,
  },

  // COMBOS
  {
    id: "prod-16",
    categoryId: "cat-5",
    name: "Combo Classic",
    description: "Classic Burger + Batata Frita + Refrigerante",
    price: 45.00,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300",
    rating: 4.8,
    reviews: 201,
    popular: true,
  },
  {
    id: "prod-17",
    categoryId: "cat-5",
    name: "Combo Premium",
    description: "Picanha Burger + Batata Frita + Suco + Sobremesa",
    price: 62.00,
    image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=300",
    rating: 4.9,
    reviews: 145,
    popular: true,
  },
  {
    id: "prod-18",
    categoryId: "cat-5",
    name: "Combo Duplo",
    description: "2x Bacon Deluxe + 2x Batata Frita + 2x Bebidas",
    price: 88.00,
    image: "https://images.unsplash.com/photo-1550547660-d9450f859450?w=300",
    rating: 4.7,
    reviews: 89,
    popular: false,
  },
];

export const mockDeliveryMethods = [
  {
    id: "delivery",
    name: "Entrega",
    description: "Entregar no meu endereço",
    fee: 5.00,
    icon: "🚗",
  },
  {
    id: "pickup",
    name: "Retirada",
    description: "Vou buscar no restaurante",
    fee: 0,
    icon: "🏪",
  },
  {
    id: "local",
    name: "Consumir no local",
    description: "Vou comer aqui",
    fee: 0,
    icon: "🪑",
  },
];

export const mockPaymentMethods = {
  online: [
    {
      id: "pix",
      name: "Pix",
      icon: "🔐",
      description: "Instantâneo e seguro",
    },
    {
      id: "nupay",
      name: "NuPay",
      icon: "💳",
      description: "Cartão Nu",
    },
    {
      id: "gpt",
      name: "Google Pay",
      icon: "📱",
      description: "Rápido e fácil",
    },
    {
      id: "applepay",
      name: "Apple Pay",
      icon: "🍎",
      description: "Com Face ID",
    },
    {
      id: "credit",
      name: "Cartão de Crédito",
      icon: "💳",
      description: "Crédito",
    },
  ],
  onDelivery: [
    {
      id: "debit",
      name: "Débito",
      icon: "💳",
      description: "Cartão de débito",
    },
    {
      id: "cash",
      name: "Dinheiro",
      icon: "💵",
      description: "Em espécie",
    },
  ],
};

export const mockAddresses = [
  {
    id: "addr-1",
    name: "Casa",
    street: "Rua das Flores",
    number: "123",
    complement: "Apto 456",
    neighborhood: "Vila Mariana",
    city: "São Paulo",
    state: "SP",
    zipCode: "04014-020",
  },
  {
    id: "addr-2",
    name: "Trabalho",
    street: "Avenida Paulista",
    number: "1000",
    complement: "Sala 200",
    neighborhood: "Bela Vista",
    city: "São Paulo",
    state: "SP",
    zipCode: "01311-100",
  },
];

// Função auxiliar para buscar categoria por ID
export const getCategoryById = (id) => mockCategories.find(cat => cat.id === id);

// Função auxiliar para buscar produto por ID
export const getProductById = (id) => mockProducts.find(prod => prod.id === id);

// Função auxiliar para buscar produtos por categoria
export const getProductsByCategory = (categoryId) =>
  mockProducts.filter(prod => prod.categoryId === categoryId);

// Função auxiliar para buscar produtos populares
export const getPopularProducts = () =>
  mockProducts.filter(prod => prod.popular).slice(0, 6);

// Função auxiliar para buscar extras de uma categoria
export const getExtrasByCategory = (categoryId) =>
  mockExtras[categoryId] || [];
