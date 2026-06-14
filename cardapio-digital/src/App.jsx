import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { CartProvider } from './context/CartContext'
import { OrderProvider } from './context/OrderContext'
import { Home } from './pages/Home'
import { Produto } from './pages/Produto'
import { Carrinho } from './pages/Carrinho'
import { Identificacao } from './pages/Identificacao'
import { Checkout } from './pages/Checkout'
import { EnderecoBairro } from './pages/EnderecoBairro'
import { EnderecoFinalizar } from './pages/EnderecoFinalizar'
import { PagamentoPix } from './pages/PagamentoPix'
import { PagamentoNuPay } from './pages/PagamentoNuPay'
import { PagamentoGPay } from './pages/PagamentoGPay'
import { PagamentoApplePay } from './pages/PagamentoApplePay'
import { PedidoRealizado } from './pages/PedidoRealizado'
import { Promos } from './pages/Promos'
import { Pedidos } from './pages/Pedidos'
import { PedidoDetalhe } from './pages/PedidoDetalhe'

function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <OrderProvider>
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
        </OrderProvider>
      </CartProvider>
    </BrowserRouter>
  )
}

export default App
