// src/pages/Product.jsx
import { useState } from 'react';
import { Button, Price, Counter, Checkbox } from '../components/atoms/Button';
import { Badge } from '../components/atoms/Button';
import { useCart } from '../hooks/useCart';
import { getExtrasByCategory } from '../data/mockData';

export function Product({ product, onClose }) {
  const [quantity, setQuantity] = useState(1);
  const [selectedExtras, setSelectedExtras] = useState([]);
  const [showConfirm, setShowConfirm] = useState(false);
  const { addItem } = useCart();

  const extras = getExtrasByCategory(product.categoryId);

  const toggleExtra = (extra) => {
    setSelectedExtras((current) => {
      const exists = current.find((e) => e.id === extra.id);
      if (exists) {
        return current.filter((e) => e.id !== extra.id);
      } else {
        return [...current, extra];
      }
    });
  };

  const extrasPrice = selectedExtras.reduce((sum, extra) => sum + extra.price, 0);
  const itemPrice = product.price + extrasPrice;
  const totalPrice = itemPrice * quantity;

  const handleAddToCart = () => {
    addItem(product, quantity, selectedExtras);
    setShowConfirm(true);
  };

  if (showConfirm) {
    return (
      <div className="text-center py-12">
        <div className="text-5xl mb-4">✓</div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Adicionado ao Carrinho!
        </h2>
        <p className="text-gray-600 mb-6">
          {quantity}x {product.name}
        </p>
        <div className="space-y-3">
          <Button
            variant="primary"
            size="lg"
            className="w-full"
            onClick={() => {
              setShowConfirm(false);
              onClose();
            }}
          >
            ← Voltar ao Cardápio
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="w-full"
            onClick={() => {
              setShowConfirm(false);
              setQuantity(1);
              setSelectedExtras([]);
            }}
          >
            Adicionar Outro Item
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Imagem */}
      <div className="relative w-full h-48 bg-gray-100 rounded-lg overflow-hidden mb-4">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
        />
        {product.popular && (
          <Badge variant="primary" className="absolute top-2 right-2">
            ⭐ Popular
          </Badge>
        )}
      </div>

      {/* Info Principal */}
      <h2 className="text-2xl font-bold text-gray-900 mb-2">
        {product.name}
      </h2>

      <p className="text-gray-600 mb-4">{product.description}</p>

      {/* Rating */}
      <div className="flex items-center gap-2 text-sm text-gray-600 mb-6">
        <span className="font-bold text-yellow-500">⭐ {product.rating}</span>
        <span>({product.reviews} avaliações)</span>
      </div>

      {/* Divisor */}
      <div className="border-t-2 border-gray-200 my-6" />

      {/* Adicionais */}
      {extras.length > 0 && (
        <div className="mb-6">
          <h3 className="font-bold text-gray-900 mb-3">Adicionais</h3>
          <div className="space-y-2">
            {extras.map((extra) => (
              <label
                key={extra.id}
                className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50"
              >
                <input
                  type="checkbox"
                  checked={selectedExtras.some((e) => e.id === extra.id)}
                  onChange={() => toggleExtra(extra)}
                  className="w-5 h-5 accent-[#FF6B35] rounded"
                />
                <span className="flex-1 text-gray-900">{extra.name}</span>
                {extra.price > 0 && (
                  <Price value={extra.price} size="sm" />
                )}
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Divisor */}
      <div className="border-t-2 border-gray-200 my-6" />

      {/* Quantidade */}
      <div className="mb-6">
        <p className="text-sm text-gray-600 mb-3">Quantidade</p>
        <Counter value={quantity} onChange={setQuantity} />
      </div>

      {/* Resumo de Preço */}
      <div className="bg-gray-50 rounded-lg p-4 mb-6 space-y-2">
        <div className="flex justify-between text-sm text-gray-600">
          <span>{product.name} x {quantity}</span>
          <Price value={product.price * quantity} />
        </div>
        {selectedExtras.length > 0 && (
          <div className="flex justify-between text-sm text-gray-600">
            <span>Adicionais x {quantity}</span>
            <Price value={extrasPrice * quantity} />
          </div>
        )}
        <div className="border-t-2 border-gray-200 pt-2 flex justify-between items-center">
          <span className="font-bold text-gray-900">Total</span>
          <Price value={totalPrice} size="lg" />
        </div>
      </div>

      {/* Botões */}
      <div className="space-y-3">
        <Button
          variant="primary"
          size="lg"
          className="w-full"
          onClick={handleAddToCart}
        >
          Adicionar ao Carrinho
        </Button>
        <Button
          variant="outline"
          size="lg"
          className="w-full"
          onClick={onClose}
        >
          Fechar
        </Button>
      </div>
    </div>
  );
}
