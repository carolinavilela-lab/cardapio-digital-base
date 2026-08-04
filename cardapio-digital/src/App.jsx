import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { CartProvider } from './context/CartContext'
import { OrderProvider } from './context/OrderContext'

const Home            = lazy(() => import('./pages/Home').then(m => ({ default: m.Home })))
const Produto         = lazy(() => import('./pages/Produto').then(m => ({ default: m.Produto })))
const Carrinho        = lazy(() => import('./pages/Carrinho').then(m => ({ default: m.Carrinho })))
const Identificacao   = lazy(() => import('./pages/Identificacao').then(m => ({ default: m.Identificacao })))
const Checkout        = lazy(() => import('./pages/Checkout').then(m => ({ default: m.Checkout })))
const EnderecoBairro  = lazy(() => import('./pages/EnderecoBairro').then(m => ({ default: m.EnderecoBairro })))
const EnderecoFinalizar = lazy(() => import('./pages/EnderecoFinalizar').then(m => ({ default: m.EnderecoFinalizar })))
const PagamentoPix    = lazy(() => import('./pages/PagamentoPix').then(m => ({ default: m.PagamentoPix })))
const PagamentoNuPay  = lazy(() => import('./pages/PagamentoNuPay').then(m => ({ default: m.PagamentoNuPay })))
const PagamentoGPay   = lazy(() => import('./pages/PagamentoGPay').then(m => ({ default: m.PagamentoGPay })))
const PagamentoApplePay = lazy(() => import('./pages/PagamentoApplePay').then(m => ({ default: m.PagamentoApplePay })))
const PedidoRealizado = lazy(() => import('./pages/PedidoRealizado').then(m => ({ default: m.PedidoRealizado })))
const Promos          = lazy(() => import('./pages/Promos').then(m => ({ default: m.Promos })))
const Pedidos         = lazy(() => import('./pages/Pedidos').then(m => ({ default: m.Pedidos })))
const PedidoDetalhe   = lazy(() => import('./pages/PedidoDetalhe').then(m => ({ default: m.PedidoDetalhe })))

function PageLoader() {
  return <div className="max-w-[440px] mx-auto min-h-screen bg-white" />
}

function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <OrderProvider>
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/produto/:id" element={<Produto />} />
              <Route path="/carrinho" element={<Carrinho />} />
              <Route path="/identificacao" element={<Identificacao />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/endereco/bairro" element={<EnderecoBairro />} />
              <Route path="/endereco/finalizar" element={<EnderecoFinalizar />} />
              <Route path="/pagamento/pix" element={<PagamentoPix />} />
              <Route path="/pagamento/nupay" element={<PagamentoNuPay />} />
              <Route path="/pagamento/gpay" element={<PagamentoGPay />} />
              <Route path="/pagamento/applepay" element={<PagamentoApplePay />} />
              <Route path="/pedido-realizado" element={<PedidoRealizado />} />
              <Route path="/promos" element={<Promos />} />
              <Route path="/pedidos" element={<Pedidos />} />
              <Route path="/pedidos/:id" element={<PedidoDetalhe />} />
            </Routes>
          </Suspense>
        </OrderProvider>
      </CartProvider>
    </BrowserRouter>
  )
}

export default App
