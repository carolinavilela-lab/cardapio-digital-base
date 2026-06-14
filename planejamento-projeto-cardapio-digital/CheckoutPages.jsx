// src/pages/Checkout/Delivery.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '../../components/molecules/Header';
import { Button, Input, RadioButton } from '../../components/atoms/Button';
import { useOrder } from '../../hooks/useOrder';
import { useCart } from '../../hooks/useCart';
import { mockDeliveryMethods } from '../../data/mockData';
import { CheckoutProgress } from './CheckoutProgress';

export function Delivery() {
  const navigate = useNavigate();
  const { delivery, setDeliveryType, setAddress } = useOrder();
  const { cartCount } = useCart();
  const [errors, setErrors] = useState({});

  const handleDeliveryTypeChange = (type) => {
    setDeliveryType(type);
  };

  const handleAddressChange = (e) => {
    const { name, value } = e.target;
    setAddress({ [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!delivery.type) {
      newErrors.type = 'Selecione um tipo de entrega';
    }

    if (delivery.type === 'delivery') {
      if (!delivery.address.street) newErrors.street = 'Rua é obrigatória';
      if (!delivery.address.number) newErrors.number = 'Número é obrigatório';
      if (!delivery.address.neighborhood) newErrors.neighborhood = 'Bairro é obrigatório';
      if (!delivery.address.zipCode) newErrors.zipCode = 'CEP é obrigatório';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateForm()) {
      navigate('/checkout/payment');
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Header cartCount={cartCount} />
      <CheckoutProgress currentStep={2} />

      <main className="max-w-2xl mx-auto px-4 py-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">
          Como você quer receber seu pedido?
        </h1>

        {/* Tipo de Entrega */}
        <div className="mb-8">
          {mockDeliveryMethods.map((method) => (
            <RadioButton
              key={method.id}
              id={method.id}
              name="delivery-type"
              value={method.id}
              label={
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{method.icon}</span>
                  <div>
                    <p className="font-bold">{method.name}</p>
                    <p className="text-sm text-gray-600">{method.description}</p>
                  </div>
                </div>
              }
              checked={delivery.type === method.id}
              onChange={() => handleDeliveryTypeChange(method.id)}
              className="mb-3"
            />
          ))}
          {errors.type && <p className="text-sm text-red-500 mt-2">{errors.type}</p>}
        </div>

        {/* Formulário de Endereço (só mostra para delivery) */}
        {delivery.type === 'delivery' && (
          <div className="bg-gray-50 rounded-lg p-6 mb-8">
            <h2 className="font-bold text-lg text-gray-900 mb-4">
              Endereço de Entrega
            </h2>

            <div className="space-y-4">
              <Input
                label="Rua"
                name="street"
                placeholder="Rua das Flores"
                value={delivery.address.street}
                onChange={handleAddressChange}
                error={errors.street}
              />

              <div className="grid grid-cols-3 gap-4">
                <Input
                  label="Número"
                  name="number"
                  placeholder="123"
                  value={delivery.address.number}
                  onChange={handleAddressChange}
                  error={errors.number}
                />

                <Input
                  label="Complemento"
                  name="complement"
                  placeholder="Apto 456"
                  value={delivery.address.complement}
                  onChange={handleAddressChange}
                />

                <Input
                  label="CEP"
                  name="zipCode"
                  placeholder="04014-020"
                  value={delivery.address.zipCode}
                  onChange={handleAddressChange}
                  error={errors.zipCode}
                />
              </div>

              <Input
                label="Bairro"
                name="neighborhood"
                placeholder="Vila Mariana"
                value={delivery.address.neighborhood}
                onChange={handleAddressChange}
                error={errors.neighborhood}
              />

              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Cidade"
                  name="city"
                  placeholder="São Paulo"
                  value={delivery.address.city}
                  onChange={handleAddressChange}
                />

                <Input
                  label="Estado"
                  name="state"
                  placeholder="SP"
                  maxLength="2"
                  value={delivery.address.state}
                  onChange={handleAddressChange}
                />
              </div>
            </div>
          </div>
        )}

        {/* Botões */}
        <div className="space-y-3">
          <Button
            variant="primary"
            size="lg"
            className="w-full"
            onClick={handleNext}
          >
            Próximo → Pagamento
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="w-full"
            onClick={() => navigate('/checkout/customer')}
          >
            ← Voltar
          </Button>
        </div>
      </main>
    </div>
  );
}

// src/pages/Checkout/Payment.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '../../components/molecules/Header';
import { Button } from '../../components/atoms/Button';
import { PaymentOption } from '../../components/molecules/PaymentOption';
import { useOrder } from '../../hooks/useOrder';
import { useCart } from '../../hooks/useCart';
import { mockPaymentMethods } from '../../data/mockData';
import { CheckoutProgress } from './CheckoutProgress';

export function Payment() {
  const navigate = useNavigate();
  const { payment, setPaymentMethod } = useOrder();
  const { cartCount } = useCart();
  const [expandOnline, setExpandOnline] = useState(true);
  const [expandOnDelivery, setExpandOnDelivery] = useState(false);

  const handlePaymentChange = (method) => {
    const isOnline = mockPaymentMethods.online.some((m) => m.id === method);
    setPaymentMethod(method, isOnline);
  };

  const handleNext = () => {
    if (payment.method) {
      navigate('/checkout/confirm');
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Header cartCount={cartCount} />
      <CheckoutProgress currentStep={3} />

      <main className="max-w-2xl mx-auto px-4 py-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">
          Qual é sua forma de pagamento?
        </h1>

        {/* Pagamento Online */}
        <div className="mb-8">
          <button
            onClick={() => setExpandOnline(!expandOnline)}
            className="w-full text-left mb-4 flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100"
          >
            <h2 className="font-bold text-lg text-gray-900">
              💳 Pagamento Online
            </h2>
            <span className="text-xl text-gray-600">
              {expandOnline ? '−' : '+'}
            </span>
          </button>

          {expandOnline && (
            <div className="space-y-3 mb-6">
              {mockPaymentMethods.online.map((method) => (
                <PaymentOption
                  key={method.id}
                  id={method.id}
                  name={method.name}
                  description={method.description}
                  icon={method.icon}
                  selected={payment.method === method.id}
                  onChange={handlePaymentChange}
                />
              ))}
            </div>
          )}
        </div>

        {/* Pagamento na Entrega */}
        <div className="mb-8">
          <button
            onClick={() => setExpandOnDelivery(!expandOnDelivery)}
            className="w-full text-left mb-4 flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100"
          >
            <h2 className="font-bold text-lg text-gray-900">
              🚗 Pagamento na Entrega
            </h2>
            <span className="text-xl text-gray-600">
              {expandOnDelivery ? '−' : '+'}
            </span>
          </button>

          {expandOnDelivery && (
            <div className="space-y-3 mb-6">
              {mockPaymentMethods.onDelivery.map((method) => (
                <PaymentOption
                  key={method.id}
                  id={method.id}
                  name={method.name}
                  description={method.description}
                  icon={method.icon}
                  selected={payment.method === method.id}
                  onChange={handlePaymentChange}
                />
              ))}
            </div>
          )}
        </div>

        {/* Botões */}
        <div className="space-y-3">
          <Button
            variant="primary"
            size="lg"
            className="w-full"
            onClick={handleNext}
            disabled={!payment.method}
          >
            Próximo → Confirmação
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="w-full"
            onClick={() => navigate('/checkout/delivery')}
          >
            ← Voltar
          </Button>
        </div>
      </main>
    </div>
  );
}

// src/pages/Checkout/Confirmation.jsx
import { useNavigate } from 'react-router-dom';
import { Header } from '../../components/molecules/Header';
import { Button, Price } from '../../components/atoms/Button';
import { useOrder } from '../../hooks/useOrder';
import { useCart } from '../../hooks/useCart';
import { CheckoutProgress } from './CheckoutProgress';
import { mockRestaurant, mockDeliveryMethods, mockPaymentMethods } from '../../data/mockData';

export function Confirmation() {
  const navigate = useNavigate();
  const { customer, delivery, payment } = useOrder();
  const { items, total, clearCart, cartCount } = useCart();

  const deliveryMethod = mockDeliveryMethods.find((m) => m.id === delivery.type);
  const paymentMethod = payment.online
    ? mockPaymentMethods.online.find((m) => m.id === payment.method)
    : mockPaymentMethods.onDelivery.find((m) => m.id === payment.method);

  const deliveryFee = deliveryMethod?.fee || 0;
  const finalTotal = total + deliveryFee;

  const handleConfirmOrder = () => {
    // Aqui você enviaria os dados para a API
    alert(`✅ Pedido confirmado!\n\nPedido #${Math.random().toString().slice(2, 8).toUpperCase()}`);
    clearCart();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-white">
      <Header cartCount={cartCount} />
      <CheckoutProgress currentStep={4} />

      <main className="max-w-2xl mx-auto px-4 py-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">
          Confirme seu Pedido
        </h1>

        {/* Itens do Carrinho */}
        <div className="bg-gray-50 rounded-lg p-4 mb-6">
          <h2 className="font-bold text-gray-900 mb-3">Itens do Pedido</h2>
          <div className="space-y-2">
            {items.map((item, index) => (
              <div key={index} className="flex justify-between text-sm">
                <span>
                  {item.qty}x {item.name}
                  {item.extras?.length > 0 && (
                    <span className="text-gray-600"> + extras</span>
                  )}
                </span>
                <Price value={item.price * item.qty + (item.extras?.reduce((sum, e) => sum + (e.price || 0), 0) || 0) * item.qty} />
              </div>
            ))}
          </div>
        </div>

        {/* Cliente */}
        <div className="bg-gray-50 rounded-lg p-4 mb-6">
          <h2 className="font-bold text-gray-900 mb-3">Dados do Cliente</h2>
          <div className="space-y-1 text-sm">
            <p><span className="text-gray-600">Nome:</span> {customer.name}</p>
            <p><span className="text-gray-600">Telefone:</span> {customer.phone}</p>
          </div>
        </div>

        {/* Entrega */}
        <div className="bg-gray-50 rounded-lg p-4 mb-6">
          <h2 className="font-bold text-gray-900 mb-3">Entrega</h2>
          <div className="space-y-1 text-sm">
            <p><span className="text-gray-600">Tipo:</span> {deliveryMethod?.name}</p>
            {delivery.type === 'delivery' && (
              <p>
                <span className="text-gray-600">Endereço:</span> {delivery.address.street}, {delivery.address.number}
                {delivery.address.complement && `, ${delivery.address.complement}`} - {delivery.address.neighborhood}
              </p>
            )}
            <p><span className="text-gray-600">Taxa:</span> <Price value={deliveryFee} /></p>
          </div>
        </div>

        {/* Pagamento */}
        <div className="bg-gray-50 rounded-lg p-4 mb-6">
          <h2 className="font-bold text-gray-900 mb-3">Pagamento</h2>
          <div className="space-y-1 text-sm">
            <p><span className="text-gray-600">Método:</span> {paymentMethod?.name}</p>
            <p><span className="text-gray-600">Tipo:</span> {payment.online ? 'Online' : 'Na Entrega'}</p>
          </div>
        </div>

        {/* Resumo Total */}
        <div className="bg-gradient-to-r from-orange-50 to-orange-100 rounded-lg p-4 mb-6 border-2 border-[#FF6B35]">
          <div className="flex justify-between items-center mb-3">
            <span className="text-gray-700">Subtotal</span>
            <Price value={total} />
          </div>
          {deliveryFee > 0 && (
            <div className="flex justify-between items-center text-sm text-gray-600 mb-3">
              <span>Taxa de Entrega</span>
              <Price value={deliveryFee} />
            </div>
          )}
          <div className="border-t-2 border-[#FF6B35] pt-3 flex justify-between items-center">
            <span className="font-bold text-gray-900 text-lg">Total a Pagar</span>
            <Price value={finalTotal} size="xl" />
          </div>
        </div>

        {/* Botões */}
        <div className="space-y-3">
          <Button
            variant="primary"
            size="lg"
            className="w-full"
            onClick={handleConfirmOrder}
          >
            ✓ Confirmar Pedido
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="w-full"
            onClick={() => navigate('/checkout/payment')}
          >
            ← Voltar e Alterar
          </Button>
          <Button
            variant="ghost"
            size="lg"
            className="w-full"
            onClick={() => navigate('/')}
          >
            ← Cancelar e Voltar ao Cardápio
          </Button>
        </div>
      </main>
    </div>
  );
}
