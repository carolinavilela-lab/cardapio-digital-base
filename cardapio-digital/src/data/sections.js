export const tabs = [
  { id: 'hamburguers',   label: 'Hamburguers' },
  { id: 'kids',          label: 'Kids' },
  { id: 'hotdog',        label: 'Hot Dog' },
  { id: 'porcoes',       label: 'Porções' },
  { id: 'porcoes-mistas', label: 'Porções Mistas' },
  { id: 'bebidas',       label: 'Bebidas' },
  { id: 'sobremesas',    label: 'Sobremesas' },
]

export const sections = [
  {
    id: 'hamburguers',
    title: 'Hamburguers',
    tag: 'ATÉ 25% OFF',
    products: [
      { id: 'cheeseburguer', name: 'Cheeseburguer', description: 'Hambúrguer artesanal, queijo derretido', price: '32,00', oldPrice: '39,00', discount: '25', cashback: '5', image: '/img/cheeseburguer.png' },
      { id: 'burguer-salada', name: 'Burguer Salada', description: 'Hambúrguer suculento com alface, tomate e cebola', price: '25,00', cashback: '5', image: '/img/burguer-salada.png' },
      { id: 'burguer-bacon', name: 'Burguer Bacon', description: 'Hambúrguer com bacon crocante e queijo', price: '32,00', cashback: '5', image: '/img/burguer-bacon.png' },
      { id: 'burguer-picles', name: 'Burguer Pícles', description: 'Hambúrguer com picles em fatias, queijo e molho', price: '22,95', oldPrice: '27,00', discount: '25', cashback: '5', image: '/img/burguer-picles.png' },
    ],
  },
  {
    id: 'kids',
    title: 'Kids',
    products: [
      { id: 'kids-cheeseburguer', name: 'Kids Cheeseburguer', description: 'Mini cheeseburguer + Mini batata + Mini coca-cola + Brinquedo', price: '29,90', cashback: '5', image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=400&h=300&fit=crop' },
      { id: 'kids-salada', name: 'Kids Burguer Salada', description: 'Mini burguer salada + Mini batata + Mini coca-cola + Brinquedo', price: '27,90', cashback: '5', image: 'https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?w=400&h=300&fit=crop' },
      { id: 'kids-bacon', name: 'Kids Burguer Bacon', description: 'Mini burguer bacon + Mini batata + Mini coca-cola + Brinquedo', price: '31,90', cashback: '5', soldOut: true, image: 'https://images.unsplash.com/photo-1586816001966-79b736744398?w=400&h=300&fit=crop' },
    ],
  },
  {
    id: 'hotdog',
    title: 'Hot Dog',
    tag: 'MAIS PEDIDOS',
    products: [
      { id: 'hotdog-tradicional', name: 'Hot Dog Tradicional', description: 'Salsicha artesanal, purê de batata, milho, ervilha e batata palha', price: '18,90', cashback: '5', image: 'https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?w=400&h=300&fit=crop' },
      { id: 'hotdog-cheddar-bacon', name: 'Hot Dog Cheddar & Bacon', description: 'Salsicha artesanal com cheddar cremoso, bacon crocante e cebola crispy', price: '24,90', cashback: '5', image: 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=400&h=300&fit=crop', popular: true },
      { id: 'hotdog-calabresa', name: 'Hot Dog Calabresa', description: 'Salsicha artesanal com calabresa acebolada, vinagrete e molho especial', price: '21,90', cashback: '5', image: 'https://images.unsplash.com/photo-1525164286253-04e68b9d94c6?w=400&h=300&fit=crop' },
    ],
  },
  {
    id: 'porcoes',
    title: 'Batata frita',
    products: [
      { id: 'batata-single', name: 'Batata single', description: 'Porção individual de batatas fritas crocantes', price: '11,80', cashback: '5', image: '/img/batata.png' },
      { id: 'batata-double', name: 'Batata-double', description: 'Porção dupla de batatas fritas crocantes', price: '21,60', oldPrice: '24,00', discount: '25', cashback: '5', image: '/img/batata-double.png' },
    ],
  },
  {
    id: 'porcoes-mistas',
    title: 'Porções Mistas',
    products: [
      { id: 'isca-batata', name: 'Isca de Carne + Batata Frita', description: 'Iscas de carne empanadas e crocantes com porção de batata frita', price: '38,90', cashback: '5', image: 'https://images.unsplash.com/photo-1585325701956-60dd9c8553bc?w=400&h=300&fit=crop' },
      { id: 'calabresa-batata', name: 'Calabresa Acebolada + Batata Frita', description: 'Calabresa grelhada com cebola dourada e porção de batata frita', price: '36,90', cashback: '5', image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=300&fit=crop' },
      { id: 'frango-batata', name: 'Frango à Passarinho + Batata Frita', description: 'Frango à passarinho temperado e crocante com porção de batata frita', price: '35,90', cashback: '5', image: 'https://images.unsplash.com/photo-1562967914-608f82629710?w=400&h=300&fit=crop' },
    ],
  },
  {
    id: 'bebidas',
    title: 'Bebidas',
    products: [
      { id: 'coca-cola', name: 'Coca-Cola 350ml', price: '5,00', cashback: '5', image: '/img/coca.png' },
      { id: 'fanta', name: 'Fanta 350ml', price: '7,00', cashback: '5', image: '/img/fanta.png' },
      { id: 'agua', name: 'Água mineral 500ml', description: 'Sem gás, servida gelada', price: '4,00', cashback: '5' },
      { id: 'sprite', name: 'Sprite 350ml', price: '6,30', oldPrice: '7,00', discount: '25', cashback: '5', image: '/img/sprite.png' },
    ],
  },
  {
    id: 'sobremesas',
    title: 'Sobremesas',
    products: [
      { id: 'sundae', name: 'Sundae', description: 'Sorvete cremoso com cobertura à sua escolha', price: '14,00', cashback: '5', image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&h=300&fit=crop' },
      { id: 'brigadeiro', name: 'Brigadeiro', description: 'Brigadeiro gourmet com chocolate belga', price: '8,00', cashback: '5', image: 'https://images.unsplash.com/photo-1541783245831-57d6fb0926d3?w=400&h=300&fit=crop' },
      { id: 'donut', name: 'Donut', description: 'Donut artesanal com cobertura especial', price: '12,00', cashback: '5', image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400&h=300&fit=crop' },
      { id: 'petit-gateau', name: 'Petit Gâteau', description: 'Bolo quente de chocolate com sorvete de creme', price: '22,00', cashback: '5', image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=400&h=300&fit=crop' },
    ],
  },
]
