# 🍔 Cardápio Digital - Guia Completo do Projeto

## 📋 Resumo Executivo

Este é um **protótipo navegável de uma plataforma white-label de cardápio digital** para restaurantes. O usuário consegue:
- Navegar por categorias e produtos
- Ver detalhes do produto com adicionais
- Adicionar ao carrinho
- Fazer checkout completo
- Escolher forma de entrega e pagamento

**Tech Stack:**
- React 18 + React Router v6
- Tailwind CSS (design system consistente)
- Context API (gerenciamento de estado)
- Dados mockados em JSON
- Bottom sheets para modais
- Deploy em Vercel

---

## 🚀 Como Começar (5 minutos)

### 1️⃣ Criar o projeto React

```bash
npx create-react-app cardapio-digital
cd cardapio-digital
```

### 2️⃣ Instalar dependências

```bash
npm install react-router-dom lucide-react
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

### 3️⃣ Configurar Tailwind

Editar `tailwind.config.js`:
```javascript
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#FF6B35",
        secondary: "#F0F0F0",
        success: "#4CAF50",
        danger: "#F44336",
      },
      borderRadius: {
        sm: "4px",
        md: "8px",
        lg: "12px",
        xl: "16px",
      },
    },
  },
  plugins: [],
}
```

### 4️⃣ Copiar os arquivos fornecidos

Os arquivos estão nesta estrutura:
```
src/
├── components/
│   ├── atoms/
│   │   ├── Button.jsx
│   │   ├── Input.jsx
│   │   ├── Badge.jsx
│   │   └── Price.jsx
│   ├── molecules/
│   │   ├── ProductCard.jsx
│   │   ├── CartItem.jsx
│   │   └── PaymentOption.jsx
│   ├── organisms/
│   │   ├── Header.jsx
│   │   ├── ProductGallery.jsx
│   │   └── CheckoutForm.jsx
│   └── common/
│       ├── BottomSheet.jsx
│       └── Navbar.jsx
├── pages/
│   ├── Home.jsx
│   ├── Product.jsx
│   ├── Cart.jsx
│   └── Checkout/
│       ├── Customer.jsx
│       ├── Delivery.jsx
│       ├── Payment.jsx
│       └── Confirmation.jsx
├── context/
│   ├── CartContext.jsx
│   ├── OrderContext.jsx
│   └── Providers.jsx
├── hooks/
│   ├── useCart.js
│   └── useOrder.js
├── data/
│   ├── mockData.js
│   └── mockProducts.js
├── styles/
│   ├── globals.css
│   └── tokens.css
├── utils/
│   ├── validation.js
│   └── formatting.js
├── App.jsx
└── index.css
```

### 5️⃣ Rodar o projeto

```bash
npm start
```

Abrirá em `http://localhost:3000`

---

## 🏗️ Estrutura de Componentes

### **Atomic Design System**

#### Atoms (Blocos básicos)
- `Button` - Variações: primary, secondary, danger, outline
- `Input` - Text, number, phone, email
- `Badge` - Tags e labels
- `Price` - Formatação de preço
- `Checkbox` / `RadioButton`

#### Molecules (Combinação de atoms)
- `ProductCard` - Card com imagem, nome, preço
- `CartItem` - Item no carrinho com controles
- `PaymentOption` - Opção de pagamento
- `AddressInput` - Campo de endereço

#### Organisms (Seções completas)
- `Header` - Logo + busca + navegação
- `ProductGallery` - Grid de produtos
- `CheckoutForm` - Formulário completo de checkout
- `BottomSheet` - Modal tipo bottom sheet

---

## 🔄 Fluxo de Dados com Context API

### **CartContext**
Gerencia o carrinho:
```javascript
{
  items: [
    {
      id: "1",
      name: "Sanduíche",
      price: 25.00,
      qty: 2,
      extras: ["Bacon", "Queijo"]
    }
  ],
  total: 50.00,
  actions: { addItem, removeItem, updateQty, clear }
}
```

### **OrderContext**
Gerencia o pedido:
```javascript
{
  customer: {
    phone: "11999999999",
    name: "João"
  },
  delivery: {
    type: "delivery", // "delivery" | "pickup" | "local"
    address: "Rua X, 123"
  },
  payment: {
    method: "pix", // "pix" | "nupay" | "gpt" | "applepay" | "credit" | "debit_cash"
    online: true
  }
}
```

---

## 📱 Rotas da Aplicação

```
/                    → Home (categorias + produtos)
/product/:id         → Detalhe do produto (em bottom sheet)
/product/:id/add     → Confirmação de adição (modal)
/cart                → Revisão do carrinho
/checkout/customer   → Identificação do cliente
/checkout/delivery   → Escolher local de entrega
/checkout/payment    → Escolher forma de pagamento
/checkout/confirm    → Resumo final
```

---

## 🎨 Paleta de Cores

```css
--primary: #FF6B35 (vermelho/laranja - botões principais)
--secondary: #F0F0F0 (cinza claro - backgrounds)
--success: #4CAF50 (verde - confirmações)
--danger: #F44336 (vermelho - erros/cancelar)
--border: #DDDDDD (bordas)
--text-primary: #1A1A1A (texto principal)
--text-secondary: #666666 (texto secundário)
```

---

## 📊 Dados Mockados

A estrutura de produtos:
```javascript
{
  restaurant: {
    id: "1",
    name: "Burger Place",
    logo: "url",
    address: "Rua X, 123"
  },
  categories: [
    { id: "cat-1", name: "Sanduíches", icon: "utensils" },
    { id: "cat-2", name: "Bebidas", icon: "droplet" },
    { id: "cat-3", name: "Sobremesas", icon: "cake" }
  ],
  products: [
    {
      id: "prod-1",
      categoryId: "cat-1",
      name: "Sanduíche X",
      description: "Descrição...",
      price: 25.00,
      image: "url",
      extras: [
        { id: "extra-1", name: "Bacon", price: 5.00 },
        { id: "extra-2", name: "Queijo extra", price: 3.00 }
      ]
    }
  ],
  deliveryMethods: [
    { id: "delivery", name: "Entrega", fee: 5.00 },
    { id: "pickup", name: "Retirada", fee: 0 },
    { id: "local", name: "No local", fee: 0 }
  ],
  paymentMethods: [
    { id: "pix", name: "Pix", online: true },
    { id: "nupay", name: "NuPay", online: true },
    { id: "gpt", name: "Google Pay", online: true },
    { id: "applepay", name: "Apple Pay", online: true },
    { id: "credit", name: "Cartão de crédito", online: true },
    { id: "debit", name: "Cartão de débito", online: false },
    { id: "cash", name: "Dinheiro", online: false }
  ]
}
```

---

## 🎯 Prioridades de Implementação

### Semana 1: MVP Core
- ✅ Home com categorias e produtos
- ✅ Detalhe de produto em bottom sheet
- ✅ Carrinho funcional
- ✅ Contextos (cart + order)

### Semana 2: Checkout
- ✅ Formulário de cliente
- ✅ Escolher entrega/pickup/local
- ✅ Formulário de endereço
- ✅ Seleção de pagamento
- ✅ Confirmação final

### Semana 3: Polish
- ✅ Validações
- ✅ Responsividade mobile
- ✅ Animações bottom sheet
- ✅ Feedback do usuário (toast/alerts)

### Semana 4: Deploy
- ✅ Build otimizado
- ✅ Deploy Vercel
- ✅ Testes responsivos
- ✅ Checklist final

---

## 💾 Deploy em Vercel

### 1. Preparar para produção

```bash
npm run build
```

### 2. Conectar Vercel

```bash
npm install -g vercel
vercel
```

Siga os prompts e seu site estará online!

### 3. Variáveis de ambiente (se precisar)

Crie `.env.local`:
```
REACT_APP_API_URL=https://api.seu-dominio.com
```

---

## 🔧 Troubleshooting

### Problema: Tailwind não está funcionando
**Solução:** Reinicie o servidor (`npm start`) depois de editar `tailwind.config.js`

### Problema: Rotas não funcionam
**Solução:** Certifique-se que `<BrowserRouter>` envolve todo o `<App />`

### Problema: Context está undefined
**Solução:** Certifique-se que a página está dentro de `<Providers>`

---

## 📞 Suporte

Se tiver dúvidas durante a implementação:
1. Verifique se todos os imports estão corretos
2. Verifique o console do navegador para errors
3. Use `console.log()` para debug
4. Teste cada página isoladamente

---

## ✅ Checklist Final

- [ ] Projeto criado e dependências instaladas
- [ ] Tailwind configurado
- [ ] Todos os arquivos copiados
- [ ] Home carregando com dados
- [ ] Clicar em produto abre bottom sheet
- [ ] Adicionar ao carrinho funciona
- [ ] Carrinho atualiza corretamente
- [ ] Checkout completo funciona
- [ ] Validações em formulários
- [ ] Design consistente em todas as telas
- [ ] Responsivo em mobile/tablet/desktop
- [ ] Build otimizado
- [ ] Pronto para Vercel

---

**Próximo passo:** Copiar os arquivos dos componentes e começar a implementar! 🚀
