// src/components/molecules/ProductCard.jsx
import { Badge, Price } from '../atoms/Button';

export function ProductCard({ product, onSelect, className = '' }) {
  const ratingColor = product.rating >= 4.7 ? 'text-yellow-500' : 'text-yellow-400';

  return (
    <button
      onClick={() => onSelect(product)}
      className={`
        group bg-white rounded-lg border-2 border-gray-200 overflow-hidden
        hover:border-[#FF6B35] hover:shadow-lg transition-all duration-200
        text-left ${className}
      `}
    >
      {/* Imagem */}
      <div className="relative w-full h-40 overflow-hidden bg-gray-100">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
        />
        {product.popular && (
          <Badge variant="primary" className="absolute top-2 right-2">
            ⭐ Popular
          </Badge>
        )}
      </div>

      {/* Conteúdo */}
      <div className="p-3">
        <h3 className="font-bold text-gray-900 text-sm mb-1 line-clamp-2">
          {product.name}
        </h3>
        
        <p className="text-xs text-gray-600 mb-3 line-clamp-2">
          {product.description}
        </p>

        {/* Rating e Reviews */}
        <div className="flex items-center gap-2 text-xs text-gray-600 mb-3">
          <span className={`font-bold ${ratingColor}`}>⭐ {product.rating}</span>
          <span>({product.reviews})</span>
        </div>

        {/* Preço */}
        <Price value={product.price} size="lg" />
      </div>
    </button>
  );
}

// src/components/molecules/CartItem.jsx
import { Counter, Price } from '../atoms/Button';

export function CartItem({ item, index, onUpdateQuantity, onRemove }) {
  const itemTotal = item.price * item.qty + (item.extras || []).reduce((sum, extra) => sum + (extra.price || 0), 0) * item.qty;

  return (
    <div className="flex gap-3 p-3 bg-gray-50 rounded-lg border-2 border-gray-200">
      {/* Imagem */}
      <img
        src={item.image}
        alt={item.name}
        className="w-20 h-20 rounded-lg object-cover"
      />

      {/* Info */}
      <div className="flex-1 flex flex-col justify-between">
        <div>
          <h4 className="font-bold text-gray-900">{item.name}</h4>
          
          {/* Extras */}
          {item.extras && item.extras.length > 0 && (
            <p className="text-xs text-gray-600 mt-1">
              + {item.extras.map(e => e.name).join(', ')}
            </p>
          )}
        </div>

        {/* Quantidade e Preço */}
        <div className="flex items-center justify-between">
          <Counter
            value={item.qty}
            onChange={(newQty) => onUpdateQuantity(index, newQty)}
          />
          <div className="text-right">
            <Price value={itemTotal} size="md" />
            <button
              onClick={() => onRemove(index)}
              className="text-xs text-[#F44336] hover:text-red-700 mt-1 font-medium"
            >
              Remover
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// src/components/molecules/Header.jsx
import { Link } from 'react-router-dom';
import { Badge } from '../atoms/Button';

export function Header({ cartCount = 0 }) {
  return (
    <header className="sticky top-0 z-40 bg-white border-b-2 border-gray-200">
      <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <span className="text-3xl">🍔</span>
          <div>
            <h1 className="font-bold text-lg text-gray-900">Burger House</h1>
            <p className="text-xs text-gray-600">Cardápio Digital</p>
          </div>
        </div>

        {/* Cart */}
        <Link
          to="/cart"
          className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <span className="text-2xl">🛒</span>
          {cartCount > 0 && (
            <Badge variant="danger" className="absolute -top-2 -right-2 text-xs px-2 py-0.5">
              {cartCount}
            </Badge>
          )}
        </Link>
      </div>
    </header>
  );
}

// src/components/molecules/BottomSheet.jsx
import { useState, useEffect } from 'react';
import { Button } from '../atoms/Button';

export function BottomSheet({ isOpen, onClose, title, children, footer }) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity"
        onClick={onClose}
      />

      {/* Sheet */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-white rounded-t-2xl max-h-[85vh] overflow-y-auto animate-slide-up">
        {/* Handle */}
        <div className="flex justify-center py-2">
          <div className="w-10 h-1 bg-gray-300 rounded-full" />
        </div>

        {/* Header */}
        <div className="sticky top-0 bg-white border-b-2 border-gray-200 px-4 py-3 flex items-center justify-between">
          <h2 className="font-bold text-lg text-gray-900">{title}</h2>
          <button
            onClick={onClose}
            className="text-2xl text-gray-600 hover:text-gray-900"
          >
            ✕
          </button>
        </div>

        {/* Content */}
        <div className="px-4 py-4">
          {children}
        </div>

        {/* Footer */}
        {footer && (
          <div className="sticky bottom-0 border-t-2 border-gray-200 bg-white px-4 py-4">
            {footer}
          </div>
        )}
      </div>

      <style>{`
        @keyframes slide-up {
          from {
            transform: translateY(100%);
          }
          to {
            transform: translateY(0);
          }
        }
        .animate-slide-up {
          animation: slide-up 0.3s ease-out;
        }
      `}</style>
    </>
  );
}

// src/components/molecules/PaymentOption.jsx
import { RadioButton } from '../atoms/Button';

export function PaymentOption({
  id,
  name,
  description,
  icon,
  selected,
  onChange,
  badge,
}) {
  return (
    <RadioButton
      id={id}
      name="payment-method"
      value={id}
      label={
        <div className="flex items-center gap-2">
          <span className="text-xl">{icon}</span>
          <span>{name}</span>
          {badge && <span className="text-xs text-gray-500">({badge})</span>}
        </div>
      }
      description={description}
      checked={selected}
      onChange={() => onChange(id)}
      className="mb-3"
    />
  );
}

// src/components/molecules/Navbar.jsx
export function Navbar({ categories, activeCategory, onSelectCategory }) {
  return (
    <nav className="sticky top-16 z-30 bg-white border-b-2 border-gray-200 overflow-x-auto">
      <div className="flex gap-2 px-4 py-3 min-w-full">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => onSelectCategory(category.id)}
            className={`
              flex items-center gap-2 px-4 py-2 rounded-lg whitespace-nowrap
              font-medium transition-all duration-200
              ${activeCategory === category.id
                ? 'bg-[#FF6B35] text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }
            `}
          >
            <span className="text-lg">{category.icon}</span>
            <span>{category.name}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}
