// src/pages/Home.jsx
import { useState, useEffect } from 'react';
import { Header } from '../components/molecules/Header';
import { Navbar } from '../components/molecules/Navbar';
import { ProductCard } from '../components/molecules/ProductCard';
import { BottomSheet } from '../components/molecules/BottomSheet';
import { Product } from './Product';
import { useCart } from '../hooks/useCart';
import {
  mockCategories,
  getProductsByCategory,
} from '../data/mockData';

export function Home() {
  const [activeCategory, setActiveCategory] = useState('cat-1');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showProductSheet, setShowProductSheet] = useState(false);
  const { cartCount } = useCart();

  const products = getProductsByCategory(activeCategory);

  return (
    <div className="min-h-screen bg-white">
      <Header cartCount={cartCount} />
      <Navbar
        categories={mockCategories}
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
      />

      {/* Grid de Produtos */}
      <main className="max-w-4xl mx-auto px-4 py-6">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelect={(prod) => {
                setSelectedProduct(prod);
                setShowProductSheet(true);
              }}
            />
          ))}
        </div>
      </main>

      {/* Bottom Sheet do Produto */}
      <BottomSheet
        isOpen={showProductSheet}
        onClose={() => {
          setShowProductSheet(false);
          setSelectedProduct(null);
        }}
        title={selectedProduct?.name || ''}
      >
        {selectedProduct && (
          <Product
            product={selectedProduct}
            onClose={() => {
              setShowProductSheet(false);
              setSelectedProduct(null);
            }}
          />
        )}
      </BottomSheet>
    </div>
  );
}

// src/pages/Cart.jsx
import { Link } from 'react-router-dom';
import { Header } from '../components/molecules/Header';
import { Button } from '../components/atoms/Button';
import { CartItem } from '../components/molecules/CartItem';
import { Price } from '../components/atoms/Button';
import { useCart } from '../hooks/useCart';

export function Cart() {
  const { items, total, cartCount, removeItem, updateQuantity } = useCart();

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-white">
        <Header cartCount={cartCount} />
        <main className="max-w-4xl mx-auto px-4 py-12 text-center">
          <div className="text-6xl mb-4">🛒</div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Seu carrinho está vazio
          </h1>
          <p className="text-gray-600 mb-6">
            Volte ao cardápio e escolha seus itens favoritos!
          </p>
          <Link to="/">
            <Button variant="primary" size="lg">
              ← Voltar ao Cardápio
            </Button>
          </Link>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Header cartCount={cartCount} />

      <main className="max-w-2xl mx-auto px-4 py-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">
          Seu Carrinho ({items.length} {items.length === 1 ? 'item' : 'itens'})
        </h1>

        {/* Itens */}
        <div className="space-y-3 mb-6">
          {items.map((item, index) => (
            <CartItem
              key={index}
              item={item}
              index={index}
              onUpdateQuantity={updateQuantity}
              onRemove={removeItem}
            />
          ))}
        </div>

        {/* Resumo */}
        <div className="bg-gray-50 rounded-lg border-2 border-gray-200 p-4 mb-6">
          <div className="flex justify-between items-center mb-3">
            <span className="text-gray-700">Subtotal</span>
            <Price value={total} />
          </div>
          <div className="border-t-2 border-gray-200 pt-3 flex justify-between items-center">
            <span className="font-bold text-gray-900 text-lg">Total</span>
            <Price value={total} size="xl" />
          </div>
        </div>

        {/* Botões */}
        <div className="space-y-3">
          <Link to="/checkout/customer" className="block">
            <Button variant="primary" size="lg" className="w-full">
              Ir para Checkout
            </Button>
          </Link>
          <Link to="/">
            <Button variant="outline" size="lg" className="w-full">
              ← Continuar Comprando
            </Button>
          </Link>
        </div>
      </main>
    </div>
  );
}

// src/pages/Checkout/Customer.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '../../components/molecules/Header';
import { Button } from '../../components/atoms/Button';
import { Input } from '../../components/atoms/Button';
import { useOrder } from '../../hooks/useOrder';
import { useCart } from '../../hooks/useCart';
import { CheckoutProgress } from './CheckoutProgress';

export function Customer() {
  const navigate = useNavigate();
  const { customer, setCustomer } = useOrder();
  const { cartCount } = useCart();
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCustomer({ [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!customer.phone.trim()) {
      newErrors.phone = 'Telefone é obrigatório';
    } else if (!/^(\(?\d{2}\)?)\s?9\d{4}-?\d{4}$/.test(customer.phone)) {
      newErrors.phone = 'Telefone inválido';
    }
    
    if (!customer.name.trim()) {
      newErrors.name = 'Nome é obrigatório';
    } else if (customer.name.trim().length < 3) {
      newErrors.name = 'Nome deve ter pelo menos 3 caracteres';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateForm()) {
      navigate('/checkout/delivery');
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Header cartCount={cartCount} />
      <CheckoutProgress currentStep={1} />

      <main className="max-w-2xl mx-auto px-4 py-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">
          Identificação do Cliente
        </h1>

        <div className="space-y-4 mb-8">
          <Input
            label="Nome completo"
            name="name"
            placeholder="Digite seu nome"
            value={customer.name}
            onChange={handleChange}
            error={errors.name}
            required
          />

          <Input
            label="Telefone (WhatsApp)"
            name="phone"
            type="tel"
            placeholder="(11) 99999-9999"
            value={customer.phone}
            onChange={handleChange}
            error={errors.phone}
            required
          />
        </div>

        <div className="space-y-3">
          <Button
            variant="primary"
            size="lg"
            className="w-full"
            onClick={handleNext}
          >
            Próximo → Entrega
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="w-full"
            onClick={() => navigate('/cart')}
          >
            ← Voltar
          </Button>
        </div>
      </main>
    </div>
  );
}

// src/pages/Checkout/CheckoutProgress.jsx
export function CheckoutProgress({ currentStep }) {
  const steps = [
    { num: 1, label: 'Cliente', path: '/checkout/customer' },
    { num: 2, label: 'Entrega', path: '/checkout/delivery' },
    { num: 3, label: 'Pagamento', path: '/checkout/payment' },
    { num: 4, label: 'Confirmação', path: '/checkout/confirm' },
  ];

  return (
    <div className="bg-gray-50 border-b-2 border-gray-200 px-4 py-6">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center justify-between">
          {steps.map((step, index) => (
            <div key={step.num} className="flex items-center flex-1">
              <div
                className={`
                  w-10 h-10 rounded-full flex items-center justify-center font-bold
                  ${step.num <= currentStep
                    ? 'bg-[#FF6B35] text-white'
                    : 'bg-gray-200 text-gray-600'
                  }
                `}
              >
                {step.num <= currentStep ? '✓' : step.num}
              </div>
              <span
                className={`
                  ml-2 text-sm font-medium
                  ${step.num <= currentStep ? 'text-gray-900' : 'text-gray-500'}
                `}
              >
                {step.label}
              </span>
              {index < steps.length - 1 && (
                <div
                  className={`
                    flex-1 h-1 mx-2 ml-3
                    ${step.num < currentStep ? 'bg-[#FF6B35]' : 'bg-gray-200'}
                  `}
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
