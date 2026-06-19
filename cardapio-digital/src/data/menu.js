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

export const productDetails = {
  cheeseburguer: {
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
  },
  'burguer-salada': {
    id: 'burguer-salada',
    name: 'Burguer Salada',
    description: 'Hambúrguer suculento com alface fresca, tomate e cebola. Leve e saboroso.',
    image: '/img/burguer-salada.png',
    price: '32,00',
    oldPrice: '39,00',
    discount: '25',
    cashback: '5',
    optionGroups: [
      {
        id: 'bs-ponto',
        name: 'Ponto da carne',
        subtitle: 'Escolha 1 opção',
        required: true,
        min: 1,
        max: 1,
        options: [
          { id: 'bs-mal', name: 'Mal passado', price: '0,00' },
          { id: 'bs-ponto', name: 'Ao ponto', price: '0,00' },
          { id: 'bs-bem', name: 'Bem passado', price: '0,00' },
        ],
      },
      {
        id: 'bs-molho',
        name: 'Escolha o molho',
        subtitle: 'Escolha até 2 opções',
        required: false,
        min: 0,
        max: 2,
        options: [
          { id: 'bs-mostarda', name: 'Mostarda e mel', description: 'Molho agridoce de mostarda com mel.', price: '3,00', image: '/img/molho-mostarda.png' },
          { id: 'bs-baconese', name: 'Baconese', description: 'Molho cremoso com sabor defumado de bacon.', price: '3,00', image: '/img/molho-baconese.png' },
          { id: 'bs-maionese', name: 'Maionese verde', description: 'Maionese temperada com ervas frescas.', price: '3,00', image: '/img/molho-maionese.png' },
        ],
      },
      {
        id: 'bs-add',
        name: 'Adicionais',
        required: false,
        min: 0,
        max: 3,
        options: [
          { id: 'bs-queijo', name: 'Queijo extra', description: 'Fatia adicional de queijo cheddar', price: '3,00', image: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=100&h=100&fit=crop' },
          { id: 'bs-bacon', name: 'Bacon crocante', description: 'Fatias de bacon crocante', price: '5,00', image: 'https://images.unsplash.com/photo-1528607929212-2636ec44253e?w=100&h=100&fit=crop' },
          { id: 'bs-cheddar', name: 'Cheddar cremoso', description: 'Porção de cheddar por cima', price: '5,00', image: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=100&h=100&fit=crop' },
        ],
      },
    ],
  },
  'burguer-bacon': {
    id: 'burguer-bacon',
    name: 'Burguer Bacon',
    description: 'Hambúrguer artesanal com bacon crocante, queijo derretido e molho especial da casa.',
    image: '/img/burguer-bacon.png',
    price: '32,00',
    cashback: '5',
    optionGroups: [
      {
        id: 'bb-ponto',
        name: 'Ponto da carne',
        subtitle: 'Escolha 1 opção',
        required: true,
        min: 1,
        max: 1,
        options: [
          { id: 'bb-mal', name: 'Mal passado', price: '0,00' },
          { id: 'bb-ponto', name: 'Ao ponto', price: '0,00' },
          { id: 'bb-bem', name: 'Bem passado', price: '0,00' },
        ],
      },
      {
        id: 'bb-molho',
        name: 'Escolha o molho',
        subtitle: 'Escolha até 2 opções',
        required: false,
        min: 0,
        max: 2,
        options: [
          { id: 'bb-mostarda', name: 'Mostarda e mel', description: 'Molho agridoce de mostarda com mel.', price: '3,00', image: '/img/molho-mostarda.png' },
          { id: 'bb-baconese', name: 'Baconese', description: 'Molho cremoso com sabor defumado de bacon.', price: '3,00', image: '/img/molho-baconese.png' },
          { id: 'bb-maionese', name: 'Maionese verde', description: 'Maionese temperada com ervas frescas.', price: '3,00', image: '/img/molho-maionese.png' },
        ],
      },
      {
        id: 'bb-add',
        name: 'Adicionais',
        required: false,
        min: 0,
        max: 3,
        options: [
          { id: 'bb-queijo', name: 'Queijo extra', description: 'Fatia adicional de queijo cheddar', price: '3,00', image: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=100&h=100&fit=crop' },
          { id: 'bb-bacon-extra', name: 'Bacon extra', description: 'Porção adicional de bacon crocante', price: '5,00', image: 'https://images.unsplash.com/photo-1528607929212-2636ec44253e?w=100&h=100&fit=crop' },
          { id: 'bb-cheddar', name: 'Cheddar cremoso', description: 'Porção de cheddar por cima', price: '5,00', image: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=100&h=100&fit=crop' },
        ],
      },
    ],
  },
  'batata-single': {
    id: 'batata-single',
    name: 'Batata Single',
    description: 'Porção individual de batatas fritas crocantes e douradas, temperadas na hora.',
    image: '/img/batata.png',
    price: '11,80',
    cashback: '5',
    optionGroups: [
      {
        id: 'bat-molho',
        name: 'Escolha o molho',
        subtitle: 'Escolha até 2 opções',
        required: false,
        min: 0,
        max: 2,
        options: [
          { id: 'bat-ketchup', name: 'Ketchup', price: '0,00' },
          { id: 'bat-mostarda', name: 'Mostarda', price: '0,00' },
          { id: 'bat-maionese', name: 'Maionese', price: '0,00' },
          { id: 'bat-barbecue', name: 'Barbecue', price: '0,00' },
        ],
      },
      {
        id: 'bat-add',
        name: 'Adicionais',
        required: false,
        min: 0,
        max: 2,
        options: [
          { id: 'bat-cheddar', name: 'Cheddar cremoso', description: 'Porção de cheddar por cima', price: '5,00', image: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=100&h=100&fit=crop' },
          { id: 'bat-bacon', name: 'Bacon crocante', description: 'Fatias de bacon por cima', price: '5,00', image: 'https://images.unsplash.com/photo-1528607929212-2636ec44253e?w=100&h=100&fit=crop' },
        ],
      },
    ],
  },
  'coca-cola': {
    id: 'coca-cola',
    name: 'Coca-Cola 350ml',
    description: 'Gelada e refrescante, perfeita para acompanhar seu pedido. Lata 350ml.',
    image: '/img/coca.png',
    price: '5,00',
    cashback: '5',
    optionGroups: [
      {
        id: 'cc-temp',
        name: 'Temperatura',
        subtitle: 'Escolha 1 opção',
        required: true,
        min: 1,
        max: 1,
        options: [
          { id: 'cc-gelada', name: 'Bem gelada', price: '0,00' },
          { id: 'cc-normal', name: 'Temperatura normal', price: '0,00' },
        ],
      },
    ],
  },
  'kids-cheeseburguer': {
    id: 'kids-cheeseburguer',
    name: 'Kids Cheeseburguer',
    description: 'Mini cheeseburguer artesanal com queijo derretido, acompanha mini batata frita, mini coca-cola e um brinquedo surpresa.',
    image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=600&h=400&fit=crop',
    price: '29,90',
    cashback: '5',
    optionGroups: [
      {
        id: 'kids-cheese-ponto',
        name: 'Ponto da carne',
        subtitle: 'Escolha 1 opção',
        required: true,
        min: 1,
        max: 1,
        options: [
          { id: 'kids-cheese-mal', name: 'Mal passado', price: '0,00' },
          { id: 'kids-cheese-ponto', name: 'Ao ponto', price: '0,00' },
          { id: 'kids-cheese-bem', name: 'Bem passado', price: '0,00' },
        ],
      },
      {
        id: 'kids-cheese-add',
        name: 'Adicionais',
        required: false,
        min: 0,
        max: 3,
        options: [
          { id: 'kids-cheese-ketchup', name: 'Ketchup extra', description: 'Sachê adicional de ketchup', price: '1,00', image: 'https://images.unsplash.com/photo-1472476443507-c7a5948772fc?w=100&h=100&fit=crop' },
          { id: 'kids-cheese-queijo', name: 'Queijo extra', description: 'Fatia adicional de queijo cheddar', price: '3,00', image: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=100&h=100&fit=crop' },
          { id: 'kids-cheese-nuggets', name: 'Mini nuggets (4un)', description: 'Nuggets crocantes de frango', price: '6,00', image: 'https://images.unsplash.com/photo-1562967914-608f82629710?w=100&h=100&fit=crop' },
        ],
      },
    ],
  },
  'kids-salada': {
    id: 'kids-salada',
    name: 'Kids Burguer Salada',
    description: 'Mini burguer com alface, tomate e cebola, acompanha mini batata frita, mini coca-cola e um brinquedo surpresa.',
    image: 'https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?w=600&h=400&fit=crop',
    price: '27,90',
    cashback: '5',
    optionGroups: [
      {
        id: 'kids-salada-ponto',
        name: 'Ponto da carne',
        subtitle: 'Escolha 1 opção',
        required: true,
        min: 1,
        max: 1,
        options: [
          { id: 'kids-salada-mal', name: 'Mal passado', price: '0,00' },
          { id: 'kids-salada-ponto', name: 'Ao ponto', price: '0,00' },
          { id: 'kids-salada-bem', name: 'Bem passado', price: '0,00' },
        ],
      },
      {
        id: 'kids-salada-add',
        name: 'Adicionais',
        required: false,
        min: 0,
        max: 3,
        options: [
          { id: 'kids-salada-ketchup', name: 'Ketchup extra', description: 'Sachê adicional de ketchup', price: '1,00', image: 'https://images.unsplash.com/photo-1472476443507-c7a5948772fc?w=100&h=100&fit=crop' },
          { id: 'kids-salada-queijo', name: 'Queijo extra', description: 'Fatia adicional de queijo cheddar', price: '3,00', image: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=100&h=100&fit=crop' },
          { id: 'kids-salada-nuggets', name: 'Mini nuggets (4un)', description: 'Nuggets crocantes de frango', price: '6,00', image: 'https://images.unsplash.com/photo-1562967914-608f82629710?w=100&h=100&fit=crop' },
        ],
      },
    ],
  },
  'kids-bacon': {
    id: 'kids-bacon',
    name: 'Kids Burguer Bacon',
    description: 'Mini burguer com bacon crocante e queijo, acompanha mini batata frita, mini coca-cola e um brinquedo surpresa.',
    image: 'https://images.unsplash.com/photo-1586816001966-79b736744398?w=600&h=400&fit=crop',
    price: '31,90',
    cashback: '5',
    optionGroups: [
      {
        id: 'kids-bacon-ponto',
        name: 'Ponto da carne',
        subtitle: 'Escolha 1 opção',
        required: true,
        min: 1,
        max: 1,
        options: [
          { id: 'kids-bacon-mal', name: 'Mal passado', price: '0,00' },
          { id: 'kids-bacon-ponto', name: 'Ao ponto', price: '0,00' },
          { id: 'kids-bacon-bem', name: 'Bem passado', price: '0,00' },
        ],
      },
      {
        id: 'kids-bacon-add',
        name: 'Adicionais',
        required: false,
        min: 0,
        max: 3,
        options: [
          { id: 'kids-bacon-ketchup', name: 'Ketchup extra', description: 'Sachê adicional de ketchup', price: '1,00', image: 'https://images.unsplash.com/photo-1472476443507-c7a5948772fc?w=100&h=100&fit=crop' },
          { id: 'kids-bacon-queijo', name: 'Queijo extra', description: 'Fatia adicional de queijo cheddar', price: '3,00', image: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=100&h=100&fit=crop' },
          { id: 'kids-bacon-nuggets', name: 'Mini nuggets (4un)', description: 'Nuggets crocantes de frango', price: '6,00', image: 'https://images.unsplash.com/photo-1562967914-608f82629710?w=100&h=100&fit=crop' },
        ],
      },
    ],
  },
  'isca-batata': {
    id: 'isca-batata',
    name: 'Isca de Carne + Batata Frita',
    description: 'Iscas de carne empanadas e crocantes, servidas com porção generosa de batata frita e molho à parte.',
    image: 'https://images.unsplash.com/photo-1585325701956-60dd9c8553bc?w=600&h=400&fit=crop',
    price: '38,90',
    cashback: '5',
    optionGroups: [
      {
        id: 'isca-molho',
        name: 'Escolha o molho',
        subtitle: 'Escolha até 2 opções',
        required: false,
        min: 0,
        max: 2,
        options: [
          { id: 'isca-ketchup', name: 'Ketchup', price: '0,00' },
          { id: 'isca-mostarda', name: 'Mostarda', price: '0,00' },
          { id: 'isca-barbecue', name: 'Barbecue', price: '0,00' },
          { id: 'isca-maionese', name: 'Maionese', price: '0,00' },
        ],
      },
      {
        id: 'isca-add',
        name: 'Adicionais',
        required: false,
        min: 0,
        max: 3,
        options: [
          { id: 'isca-cheddar', name: 'Cheddar cremoso', description: 'Porção de cheddar por cima', price: '5,00', image: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=100&h=100&fit=crop' },
          { id: 'isca-bacon', name: 'Bacon crocante', description: 'Fatias de bacon crocante', price: '5,00', image: 'https://images.unsplash.com/photo-1528607929212-2636ec44253e?w=100&h=100&fit=crop' },
          { id: 'isca-batata-extra', name: 'Batata frita extra', description: 'Porção adicional de batata', price: '8,00', image: 'https://images.unsplash.com/photo-1573080496104-febdb46753f7?w=100&h=100&fit=crop' },
        ],
      },
    ],
  },
  'calabresa-batata': {
    id: 'calabresa-batata',
    name: 'Calabresa Acebolada + Batata Frita',
    description: 'Calabresa grelhada com cebola dourada na manteiga, acompanha porção generosa de batata frita.',
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&h=400&fit=crop',
    price: '36,90',
    cashback: '5',
    optionGroups: [
      {
        id: 'cal-molho',
        name: 'Escolha o molho',
        subtitle: 'Escolha até 2 opções',
        required: false,
        min: 0,
        max: 2,
        options: [
          { id: 'cal-ketchup', name: 'Ketchup', price: '0,00' },
          { id: 'cal-mostarda', name: 'Mostarda', price: '0,00' },
          { id: 'cal-vinagrete', name: 'Vinagrete', price: '0,00' },
          { id: 'cal-pimenta', name: 'Molho de pimenta', price: '0,00' },
        ],
      },
      {
        id: 'cal-add',
        name: 'Adicionais',
        required: false,
        min: 0,
        max: 3,
        options: [
          { id: 'cal-cheddar', name: 'Cheddar cremoso', description: 'Porção de cheddar por cima', price: '5,00', image: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=100&h=100&fit=crop' },
          { id: 'cal-farofa', name: 'Farofa', description: 'Farofa crocante temperada', price: '4,00', image: 'https://images.unsplash.com/photo-1563292769-4e05b684851a?w=100&h=100&fit=crop' },
          { id: 'cal-batata-extra', name: 'Batata frita extra', description: 'Porção adicional de batata', price: '8,00', image: 'https://images.unsplash.com/photo-1573080496104-febdb46753f7?w=100&h=100&fit=crop' },
        ],
      },
    ],
  },
  'frango-batata': {
    id: 'frango-batata',
    name: 'Frango à Passarinho + Batata Frita',
    description: 'Frango à passarinho bem temperado e crocante, acompanha porção generosa de batata frita.',
    image: 'https://images.unsplash.com/photo-1562967914-608f82629710?w=600&h=400&fit=crop',
    price: '35,90',
    cashback: '5',
    optionGroups: [
      {
        id: 'frango-molho',
        name: 'Escolha o molho',
        subtitle: 'Escolha até 2 opções',
        required: false,
        min: 0,
        max: 2,
        options: [
          { id: 'frango-ketchup', name: 'Ketchup', price: '0,00' },
          { id: 'frango-mostarda', name: 'Mostarda', price: '0,00' },
          { id: 'frango-barbecue', name: 'Barbecue', price: '0,00' },
          { id: 'frango-pimenta', name: 'Molho de pimenta', price: '0,00' },
        ],
      },
      {
        id: 'frango-add',
        name: 'Adicionais',
        required: false,
        min: 0,
        max: 3,
        options: [
          { id: 'frango-cheddar', name: 'Cheddar cremoso', description: 'Porção de cheddar por cima', price: '5,00', image: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=100&h=100&fit=crop' },
          { id: 'frango-polenta', name: 'Polenta frita', description: 'Palitos de polenta crocante', price: '6,00', image: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=100&h=100&fit=crop' },
          { id: 'frango-batata-extra', name: 'Batata frita extra', description: 'Porção adicional de batata', price: '8,00', image: 'https://images.unsplash.com/photo-1573080496104-febdb46753f7?w=100&h=100&fit=crop' },
        ],
      },
    ],
  },
  'hotdog-tradicional': {
    id: 'hotdog-tradicional',
    name: 'Hot Dog Tradicional',
    description: 'Salsicha artesanal no pão macio, com purê de batata, milho, ervilha, batata palha e molhos.',
    image: 'https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?w=600&h=400&fit=crop',
    price: '18,90',
    cashback: '5',
    optionGroups: [
      {
        id: 'hd-trad-molho',
        name: 'Escolha os molhos',
        subtitle: 'Escolha até 2 opções',
        required: false,
        min: 0,
        max: 2,
        options: [
          { id: 'hd-trad-ketchup', name: 'Ketchup', price: '0,00' },
          { id: 'hd-trad-mostarda', name: 'Mostarda', price: '0,00' },
          { id: 'hd-trad-maionese', name: 'Maionese', price: '0,00' },
        ],
      },
      {
        id: 'hd-trad-add',
        name: 'Adicionais',
        required: false,
        min: 0,
        max: 4,
        options: [
          { id: 'hd-trad-cheddar', name: 'Cheddar cremoso', description: 'Porção generosa de cheddar', price: '4,00', image: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=100&h=100&fit=crop' },
          { id: 'hd-trad-bacon', name: 'Bacon crocante', description: 'Fatias de bacon crocante', price: '5,00', image: 'https://images.unsplash.com/photo-1528607929212-2636ec44253e?w=100&h=100&fit=crop' },
          { id: 'hd-trad-salsicha', name: 'Salsicha extra', description: 'Uma salsicha adicional', price: '6,00', image: 'https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?w=100&h=100&fit=crop' },
          { id: 'hd-trad-palha', name: 'Batata palha extra', description: 'Porção extra de batata palha', price: '2,00', image: 'https://images.unsplash.com/photo-1573080496104-febdb46753f7?w=100&h=100&fit=crop' },
        ],
      },
    ],
  },
  'hotdog-cheddar-bacon': {
    id: 'hotdog-cheddar-bacon',
    name: 'Hot Dog Cheddar & Bacon',
    description: 'Salsicha artesanal com cheddar cremoso derretido, bacon crocante, cebola crispy e molho barbecue.',
    image: 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=600&h=400&fit=crop',
    price: '24,90',
    cashback: '5',
    optionGroups: [
      {
        id: 'hd-cb-molho',
        name: 'Escolha os molhos',
        subtitle: 'Escolha até 2 opções',
        required: false,
        min: 0,
        max: 2,
        options: [
          { id: 'hd-cb-ketchup', name: 'Ketchup', price: '0,00' },
          { id: 'hd-cb-mostarda', name: 'Mostarda', price: '0,00' },
          { id: 'hd-cb-barbecue', name: 'Barbecue', price: '0,00' },
        ],
      },
      {
        id: 'hd-cb-add',
        name: 'Adicionais',
        required: false,
        min: 0,
        max: 4,
        options: [
          { id: 'hd-cb-cheddar', name: 'Cheddar extra', description: 'Porção extra de cheddar cremoso', price: '4,00', image: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=100&h=100&fit=crop' },
          { id: 'hd-cb-bacon', name: 'Bacon extra', description: 'Porção extra de bacon', price: '5,00', image: 'https://images.unsplash.com/photo-1528607929212-2636ec44253e?w=100&h=100&fit=crop' },
          { id: 'hd-cb-salsicha', name: 'Salsicha extra', description: 'Uma salsicha adicional', price: '6,00', image: 'https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?w=100&h=100&fit=crop' },
          { id: 'hd-cb-onion', name: 'Cebola crispy extra', description: 'Cebola empanada crocante', price: '3,00', image: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=100&h=100&fit=crop' },
        ],
      },
    ],
  },
  'hotdog-calabresa': {
    id: 'hotdog-calabresa',
    name: 'Hot Dog Calabresa',
    description: 'Salsicha artesanal com calabresa acebolada, vinagrete fresco e molho especial da casa.',
    image: 'https://images.unsplash.com/photo-1525164286253-04e68b9d94c6?w=600&h=400&fit=crop',
    price: '21,90',
    cashback: '5',
    optionGroups: [
      {
        id: 'hd-cal-molho',
        name: 'Escolha os molhos',
        subtitle: 'Escolha até 2 opções',
        required: false,
        min: 0,
        max: 2,
        options: [
          { id: 'hd-cal-ketchup', name: 'Ketchup', price: '0,00' },
          { id: 'hd-cal-mostarda', name: 'Mostarda', price: '0,00' },
          { id: 'hd-cal-pimenta', name: 'Molho de pimenta', price: '0,00' },
        ],
      },
      {
        id: 'hd-cal-add',
        name: 'Adicionais',
        required: false,
        min: 0,
        max: 4,
        options: [
          { id: 'hd-cal-cheddar', name: 'Cheddar cremoso', description: 'Porção generosa de cheddar', price: '4,00', image: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=100&h=100&fit=crop' },
          { id: 'hd-cal-calabresa', name: 'Calabresa extra', description: 'Porção extra de calabresa acebolada', price: '5,00', image: 'https://images.unsplash.com/photo-1528607929212-2636ec44253e?w=100&h=100&fit=crop' },
          { id: 'hd-cal-salsicha', name: 'Salsicha extra', description: 'Uma salsicha adicional', price: '6,00', image: 'https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?w=100&h=100&fit=crop' },
          { id: 'hd-cal-vinagrete', name: 'Vinagrete extra', description: 'Porção extra de vinagrete fresco', price: '2,00', image: 'https://images.unsplash.com/photo-1563292769-4e05b684851a?w=100&h=100&fit=crop' },
        ],
      },
    ],
  },
  sundae: {
    id: 'sundae',
    name: 'Sundae',
    description: 'Sorvete cremoso com cobertura à sua escolha, granulado e chantilly.',
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600&h=400&fit=crop',
    price: '14,00',
    cashback: '5',
    optionGroups: [
      {
        id: 'sorvete',
        name: 'Escolha o sorvete',
        subtitle: 'Escolha 1 opção',
        required: true,
        min: 1,
        max: 1,
        options: [
          { id: 'sorvete-creme', name: 'Creme', description: 'Sorvete de creme tradicional', price: '0,00', image: 'https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=100&h=100&fit=crop' },
          { id: 'sorvete-chocolate', name: 'Chocolate', description: 'Sorvete de chocolate belga', price: '0,00', image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=100&h=100&fit=crop' },
          { id: 'sorvete-morango', name: 'Morango', description: 'Sorvete de morango natural', price: '0,00', image: 'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=100&h=100&fit=crop' },
        ],
      },
      {
        id: 'cobertura',
        name: 'Escolha a cobertura',
        subtitle: 'Escolha 1 opção',
        required: true,
        min: 1,
        max: 1,
        options: [
          { id: 'cob-caramelo', name: 'Caramelo', description: 'Cobertura de caramelo cremoso', price: '0,00', image: 'https://images.unsplash.com/photo-1517578239113-b03992dcdd25?w=100&h=100&fit=crop' },
          { id: 'cob-chocolate', name: 'Chocolate', description: 'Cobertura de chocolate meio amargo', price: '0,00', image: 'https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=100&h=100&fit=crop' },
          { id: 'cob-morango', name: 'Morango', description: 'Cobertura de morango com pedaços', price: '0,00', image: 'https://images.unsplash.com/photo-1488900128323-21503983a07e?w=100&h=100&fit=crop' },
        ],
      },
      {
        id: 'sundae-adicionais',
        name: 'Adicionais',
        required: false,
        min: 0,
        max: 3,
        options: [
          { id: 'add-granulado', name: 'Granulado', description: 'Granulado de chocolate', price: '2,00', image: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=100&h=100&fit=crop' },
          { id: 'add-chantilly', name: 'Chantilly', description: 'Chantilly fresco', price: '3,00', image: 'https://images.unsplash.com/photo-1488477304112-4944851de03d?w=100&h=100&fit=crop' },
          { id: 'add-castanhas', name: 'Castanhas', description: 'Mix de castanhas trituradas', price: '4,00', image: 'https://images.unsplash.com/photo-1563292769-4e05b684851a?w=100&h=100&fit=crop' },
        ],
      },
    ],
  },
  brigadeiro: {
    id: 'brigadeiro',
    name: 'Brigadeiro',
    description: 'Brigadeiro gourmet feito com chocolate belga e granulado crocante.',
    image: 'https://images.unsplash.com/photo-1541783245831-57d6fb0926d3?w=600&h=400&fit=crop',
    price: '8,00',
    cashback: '5',
    optionGroups: [
      {
        id: 'brig-adicionais',
        name: 'Adicionais',
        required: false,
        min: 0,
        max: 3,
        options: [
          { id: 'brig-granulado', name: 'Granulado extra', description: 'Porção extra de granulado', price: '1,50', image: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=100&h=100&fit=crop' },
          { id: 'brig-ninho', name: 'Leite ninho', description: 'Cobertura de leite ninho', price: '2,00', image: 'https://images.unsplash.com/photo-1488477304112-4944851de03d?w=100&h=100&fit=crop' },
          { id: 'brig-nutella', name: 'Nutella', description: 'Porção de Nutella', price: '4,00', image: 'https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=100&h=100&fit=crop' },
        ],
      },
    ],
  },
  donut: {
    id: 'donut',
    name: 'Donut',
    description: 'Donut artesanal fresquinho com cobertura e recheio especial.',
    image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=600&h=400&fit=crop',
    price: '12,00',
    cashback: '5',
    optionGroups: [
      {
        id: 'donut-sabor',
        name: 'Escolha o sabor',
        subtitle: 'Escolha 1 opção',
        required: true,
        min: 1,
        max: 1,
        options: [
          { id: 'donut-tradicional', name: 'Tradicional', description: 'Donut clássico com açúcar e canela', price: '0,00', image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=100&h=100&fit=crop' },
          { id: 'donut-chocolate', name: 'Chocolate', description: 'Cobertura de chocolate com granulado', price: '0,00', image: 'https://images.unsplash.com/photo-1558326567-98ae2405596b?w=100&h=100&fit=crop' },
          { id: 'donut-frutas', name: 'Frutas vermelhas', description: 'Cobertura de frutas vermelhas com glacê', price: '0,00', image: 'https://images.unsplash.com/photo-1527904324834-3bda86da6771?w=100&h=100&fit=crop' },
        ],
      },
      {
        id: 'donut-adicionais',
        name: 'Adicionais',
        required: false,
        min: 0,
        max: 3,
        options: [
          { id: 'donut-cob-extra', name: 'Cobertura extra', description: 'Porção adicional de cobertura', price: '3,00', image: 'https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=100&h=100&fit=crop' },
          { id: 'donut-doce-leite', name: 'Recheio doce de leite', description: 'Recheio cremoso de doce de leite', price: '4,00', image: 'https://images.unsplash.com/photo-1517578239113-b03992dcdd25?w=100&h=100&fit=crop' },
        ],
      },
    ],
  },
  'petit-gateau': {
    id: 'petit-gateau',
    name: 'Petit Gâteau',
    description: 'Bolo quente de chocolate com centro derretido, acompanha sorvete de creme.',
    image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=600&h=400&fit=crop',
    price: '22,00',
    cashback: '5',
    optionGroups: [
      {
        id: 'petit-adicionais',
        name: 'Adicionais',
        required: false,
        min: 0,
        max: 3,
        options: [
          { id: 'petit-sorvete', name: 'Bola de sorvete extra', description: 'Sorvete de creme adicional', price: '5,00', image: 'https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=100&h=100&fit=crop' },
          { id: 'petit-frutas', name: 'Calda de frutas vermelhas', description: 'Calda artesanal de frutas', price: '3,00', image: 'https://images.unsplash.com/photo-1488900128323-21503983a07e?w=100&h=100&fit=crop' },
          { id: 'petit-chantilly', name: 'Chantilly', description: 'Chantilly fresco', price: '3,00', image: 'https://images.unsplash.com/photo-1488477304112-4944851de03d?w=100&h=100&fit=crop' },
        ],
      },
    ],
  },
}

export const productDetail = productDetails.cheeseburguer

export const tabs = [
  { id: 'hamburguers', label: 'Hamburguers' },
  { id: 'kids',        label: 'Kids' },
  { id: 'hotdog',      label: 'Hot Dog' },
  { id: 'porcoes',     label: 'Porções' },
  { id: 'porcoes-mistas', label: 'Porções Mistas' },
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
    id: 'kids',
    title: 'Kids',
    products: [
      {
        id: 'kids-cheeseburguer',
        name: 'Kids Cheeseburguer',
        description: 'Mini cheeseburguer + Mini batata + Mini coca-cola + Brinquedo',
        price: '29,90',
        cashback: '5',
        image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=400&h=300&fit=crop',
      },
      {
        id: 'kids-salada',
        name: 'Kids Burguer Salada',
        description: 'Mini burguer salada + Mini batata + Mini coca-cola + Brinquedo',
        price: '27,90',
        cashback: '5',
        image: 'https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?w=400&h=300&fit=crop',
      },
      {
        id: 'kids-bacon',
        name: 'Kids Burguer Bacon',
        description: 'Mini burguer bacon + Mini batata + Mini coca-cola + Brinquedo',
        price: '31,90',
        cashback: '5',
        image: 'https://images.unsplash.com/photo-1586816001966-79b736744398?w=400&h=300&fit=crop',
      },
    ],
  },
  {
    id: 'hotdog',
    title: 'Hot Dog',
    products: [
      {
        id: 'hotdog-tradicional',
        name: 'Hot Dog Tradicional',
        description: 'Salsicha artesanal, purê de batata, milho, ervilha e batata palha',
        price: '18,90',
        cashback: '5',
        image: 'https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?w=400&h=300&fit=crop',
      },
      {
        id: 'hotdog-cheddar-bacon',
        name: 'Hot Dog Cheddar & Bacon',
        description: 'Salsicha artesanal com cheddar cremoso, bacon crocante e cebola crispy',
        price: '24,90',
        cashback: '5',
        image: 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=400&h=300&fit=crop',
        popular: true,
      },
      {
        id: 'hotdog-calabresa',
        name: 'Hot Dog Calabresa',
        description: 'Salsicha artesanal com calabresa acebolada, vinagrete e molho especial',
        price: '21,90',
        cashback: '5',
        image: 'https://images.unsplash.com/photo-1525164286253-04e68b9d94c6?w=400&h=300&fit=crop',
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
    id: 'porcoes-mistas',
    title: 'Porções Mistas',
    products: [
      {
        id: 'isca-batata',
        name: 'Isca de Carne + Batata Frita',
        description: 'Iscas de carne empanadas e crocantes com porção de batata frita',
        price: '38,90',
        cashback: '5',
        image: 'https://images.unsplash.com/photo-1585325701956-60dd9c8553bc?w=400&h=300&fit=crop',
      },
      {
        id: 'calabresa-batata',
        name: 'Calabresa Acebolada + Batata Frita',
        description: 'Calabresa grelhada com cebola dourada e porção de batata frita',
        price: '36,90',
        cashback: '5',
        image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=300&fit=crop',
      },
      {
        id: 'frango-batata',
        name: 'Frango à Passarinho + Batata Frita',
        description: 'Frango à passarinho temperado e crocante com porção de batata frita',
        price: '35,90',
        cashback: '5',
        image: 'https://images.unsplash.com/photo-1562967914-608f82629710?w=400&h=300&fit=crop',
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
  {
    id: 'sobremesas',
    title: 'Sobremesas',
    products: [
      {
        id: 'sundae',
        name: 'Sundae',
        description: 'Sorvete cremoso com cobertura à sua escolha',
        price: '14,00',
        cashback: '5',
        image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&h=300&fit=crop',
      },
      {
        id: 'brigadeiro',
        name: 'Brigadeiro',
        description: 'Brigadeiro gourmet com chocolate belga',
        price: '8,00',
        cashback: '5',
        image: 'https://images.unsplash.com/photo-1541783245831-57d6fb0926d3?w=400&h=300&fit=crop',
      },
      {
        id: 'donut',
        name: 'Donut',
        description: 'Donut artesanal com cobertura especial',
        price: '12,00',
        cashback: '5',
        image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400&h=300&fit=crop',
      },
      {
        id: 'petit-gateau',
        name: 'Petit Gâteau',
        description: 'Bolo quente de chocolate com sorvete de creme',
        price: '22,00',
        cashback: '5',
        image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=400&h=300&fit=crop',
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

export const productVideos = {
  'cheeseburguer':  { src: '/videos/cheeseburguer.mp4',  poster: '/img/cheeseburguer-poster.png' },
  'burguer-salada': { src: '/videos/burguer-salada.mp4', poster: '/img/burguer-salada-poster.png' },
  'burguer-bacon':  { src: '/videos/burguer-bacon.mp4',  poster: '/img/burguer-bacon-poster.png' },
  'batata-single':  { src: '/videos/batata-single.mp4',  poster: '/img/batata-single-poster.png' },
  'coca-cola':      { src: '/videos/coca-cola.mp4',      poster: '/img/coca-cola-poster.png' },
}

// Produtos populares ("Peça também" / carrinho vazio)
export const popularProductIds = ['coca-cola', 'batata-single', 'sprite', 'fanta']
export const getPopularProducts = () => {
  const all = sections.flatMap((s) => s.products)
  return popularProductIds.map((id) => all.find((p) => p.id === id)).filter(Boolean)
}
