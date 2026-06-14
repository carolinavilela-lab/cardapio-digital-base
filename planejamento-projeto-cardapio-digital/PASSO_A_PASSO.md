# 📋 Guia Passo a Passo - Implementação do Cardápio Digital

## 🎯 Objetivo Final

Você terá um **protótipo totalmente funcional** de uma plataforma de cardápio digital que pode ser:
- Usado como demo para clientes
- Base para integração com API real
- Deployed imediatamente em produção
- Expandido com novas funcionalidades

---

## 📌 PASSO 1: Setup do Projeto (10 minutos)

### Terminal
```bash
# 1. Criar projeto
npx create-react-app cardapio-digital
cd cardapio-digital

# 2. Instalar dependências
npm install react-router-dom lucide-react

# 3. Instalar Tailwind
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

# 4. Rodar
npm start
```

### Editar `tailwind.config.js`
```javascript
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  theme: { extend: { colors: { primary: "#FF6B35" } } },
}
```

### Editar `src/index.css`
Copie o conteúdo do arquivo `index.css` fornecido.

---

## 📌 PASSO 2: Criar Estrutura de Pastas (2 minutos)

```bash
# No terminal, criar as pastas
mkdir -p src/components/{atoms,molecules,organisms}
mkdir -p src/pages/Checkout
mkdir -p src/context
mkdir -p src/hooks
mkdir -p src/data
mkdir -p src/styles
```

---

## 📌 PASSO 3: Copiar Arquivo de Dados (2 minutos)

Criar `src/data/mockData.js` com o conteúdo do arquivo fornecido.

Este arquivo contém:
- ✅ Dados do restaurante
- ✅ Categorias
- ✅ Produtos (18 produtos de exemplo)
- ✅ Adicionais/Extras
- ✅ Métodos de entrega
- ✅ Métodos de pagamento
- ✅ Funções auxiliares

---

## 📌 PASSO 4: Implementar Contextos (5 minutos)

### Criar `src/context/CartContext.jsx`
Copiar do arquivo `CartContext.jsx` fornecido.
- Gerencia itens do carrinho
- Calcula totais automaticamente
- Ações: addItem, removeItem, updateQuantity, clear

### Criar `src/context/OrderContext.jsx`
Copiar do arquivo `OrderContext.jsx` fornecido.
- Gerencia dados do pedido
- Cliente (nome + telefone)
- Entrega (tipo + endereço)
- Pagamento (método + tipo)

### Criar `src/hooks/useCart.js` e `src/hooks/useOrder.js`
Copiar do arquivo `hooks.js` fornecido.
- Facilitam uso dos contextos nas páginas
- Validam se estão dentro de Providers

---

## 📌 PASSO 5: Implementar Componentes Atoms (10 minutos)

Criar arquivo `src/components/atoms/` com:

1. **Button.jsx** - 5 variações (primary, secondary, outline, danger, ghost)
2. **Input.jsx** - Com label, error, placeholder
3. **Badge.jsx** - Para tags e labels
4. **Price.jsx** - Formatação BRL automática
5. **Counter.jsx** - Aumentar/diminuir quantidade
6. **RadioButton.jsx** - Opções com descrição
7. **Checkbox.jsx** - Seleção múltipla

Copiar do arquivo `Atoms.jsx` fornecido.

---

## 📌 PASSO 6: Implementar Componentes Molecules (15 minutos)

Criar arquivo `src/components/molecules/` com:

1. **ProductCard.jsx** - Card produto com imagem, rating
2. **CartItem.jsx** - Item no carrinho
3. **Header.jsx** - Logo + carrinho
4. **Navbar.jsx** - Menu de categorias
5. **BottomSheet.jsx** - Modal animado
6. **PaymentOption.jsx** - Opção de pagamento

Copiar do arquivo `Molecules.jsx` fornecido.

**Importante:** Este arquivo usa os Atoms, então os componentes já estarão prontos.

---

## 📌 PASSO 7: Implementar Páginas (20 minutos)

### `src/pages/Home.jsx`
- Mostra categorias + produtos
- Bottom sheet de produto
- Carrinho funcional

### `src/pages/Product.jsx`
- Detalhes do produto
- Seleção de adicionais
- Counter de quantidade
- Botão adicionar ao carrinho

### `src/pages/Cart.jsx`
- Lista de itens
- Atualizar quantidade
- Remover itens
- Resumo de preço
- Botão Checkout

### `src/pages/Checkout/Customer.jsx`
- Formulário (nome + telefone)
- Validação
- Próximo → Delivery

### `src/pages/Checkout/Delivery.jsx`
- Opções: Entrega/Retirada/No local
- Formulário de endereço (se entrega)
- Validação

### `src/pages/Checkout/Payment.jsx`
- Métodos online (expandível)
- Métodos na entrega (colapsável)
- Seleção

### `src/pages/Checkout/Confirmation.jsx`
- Resumo completo
- Itens + cliente + entrega + pagamento
- Botão confirmar pedido

### `src/pages/Checkout/CheckoutProgress.jsx`
- Indicador de progresso
- 4 passos

Copiar dos arquivos `Pages.jsx`, `Product.jsx`, `CheckoutPages.jsx`.

---

## 📌 PASSO 8: Criar App.jsx (3 minutos)

Copiar do arquivo `App.jsx` fornecido.

Isso configura:
- BrowserRouter
- Todos as rotas
- Providers (CartProvider + OrderProvider)

---

## 📌 PASSO 9: Testar Localmente (5 minutos)

```bash
npm start
```

**Checklist de testes:**
- [ ] Home carrega com produtos
- [ ] Clicar em produto abre bottom sheet
- [ ] Adicionar ao carrinho atualiza contagem
- [ ] Ir ao carrinho mostra itens
- [ ] Checkout completo funciona
- [ ] Confirmação mostra dados corretos

---

## 🚀 PASSO 10: Deploy em Vercel (5 minutos)

### Build
```bash
npm run build
```

### Deploy
```bash
npm install -g vercel
vercel
```

Siga os prompts e seu site estará online!

**URL final:** `seu-projeto.vercel.app`

---

## 📊 Estimativa de Tempo Total

| Fase | Atividade | Tempo |
|------|-----------|-------|
| Setup | Criar projeto + dependências | 10 min |
| Estrutura | Pastas + dados mockados | 5 min |
| Contextos | CartContext + OrderContext | 5 min |
| Atoms | 6 componentes básicos | 10 min |
| Molecules | 6 componentes compostos | 15 min |
| Páginas | Home + Product + Cart + Checkout | 30 min |
| App | Rotas + Providers | 3 min |
| Testes | Testar todas as funcionalidades | 10 min |
| **Deploy** | **Vercel** | **5 min** |
| **TOTAL** | | **~90 minutos** |

---

## ✨ O Que Você Terá Ao Final

✅ Protótipo navegável 100% funcional  
✅ Design system consistente com Tailwind  
✅ Context API para estado global  
✅ Dados mockados (fácil integrar API)  
✅ Checkout completo com validação  
✅ Responsivo (mobile/tablet/desktop)  
✅ Pronto para Vercel  
✅ Código limpo e bem estruturado  
✅ Fácil de expandir com novas funcionalidades  

---

## 🎯 Próximas Melhorias (Opcionais)

Depois de rodar o protótipo básico, você pode adicionar:

1. **API Real**
   - Trocar `mockData.js` por chamadas fetch
   - Exemplo: `getProducts()` → `fetch('/api/products')`

2. **Autenticação**
   - Login/Cadastro
   - Salvar perfil do cliente
   - Histórico de pedidos

3. **Pagamento Real**
   - Stripe, PayPal, ou outro gateway
   - Webhook para confirmação

4. **Notificações**
   - Toast (sucesso, erro, aviso)
   - Email com detalhes do pedido
   - SMS com status do pedido

5. **Analytics**
   - Google Analytics
   - Rastrear eventos importantes
   - Dashboard de métricas

6. **Performance**
   - Lazy loading de imagens
   - Code splitting
   - Service Worker

---

## 📞 Dúvidas Frequentes

**P: Preciso de um servidor para rodar?**  
R: Não! É 100% front-end. Vercel hospeda gratuitamente.

**P: Como troco o logo/cores?**  
R: Edite `src/data/mockData.js` (logo) e `tailwind.config.js` (cores).

**P: Como integro com minha API?**  
R: Substitua `mockData` por `fetch('/api/...').then(...)`

**P: Como persisto dados no carrinho?**  
R: Adicione localStorage no CartContext ou use AsyncStorage.

**P: Posso usar isso em produção?**  
R: Sim! É totalmente pronto. Só precisa integrar com API real.

---

## 🎓 Conceitos Aprendidos

Ao completar este projeto, você terá experiência com:

- ✅ React Hooks (useState, useContext, useReducer)
- ✅ Context API (estado global)
- ✅ React Router (navegação)
- ✅ Tailwind CSS (estilização)
- ✅ Atomic Design (organização de componentes)
- ✅ Validação de formulários
- ✅ Formatação de dados
- ✅ Deploy em Vercel
- ✅ UX/UI Patterns (bottom sheet, progress indicator)
- ✅ E-commerce flow

---

## 🏆 Parabéns!

Você acabou de criar um **protótipo profissional e pronto para produção** de uma plataforma de cardápio digital!

**Próximo passo:** Usar como base para sua startup, vender para restaurantes, ou integrar com seu backend.

---

**Bora codar! 🚀**
