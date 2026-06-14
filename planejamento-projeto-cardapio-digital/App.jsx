// src/App.jsx
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { OrderProvider } from './context/OrderContext';
import { Home } from './pages/Home';
import { Cart } from './pages/Cart';
import { Customer } from './pages/Checkout/Customer';
import { Delivery } from './pages/Checkout/Delivery';
import { Payment } from './pages/Checkout/Payment';
import { Confirmation } from './pages/Checkout/Confirmation';

function App() {
  return (
    <Router>
      <CartProvider>
        <OrderProvider>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout/customer" element={<Customer />} />
            <Route path="/checkout/delivery" element={<Delivery />} />
            <Route path="/checkout/payment" element={<Payment />} />
            <Route path="/checkout/confirm" element={<Confirmation />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </OrderProvider>
      </CartProvider>
    </Router>
  );
}

export default App;
