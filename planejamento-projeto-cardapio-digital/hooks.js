// src/hooks/useCart.js
import { useContext } from 'react';
import { CartContext } from '../context/CartContext';

export function useCart() {
  const context = useContext(CartContext);
  
  if (!context) {
    throw new Error('useCart deve ser usado dentro de CartProvider');
  }
  
  return context;
}

// src/hooks/useOrder.js
import { useContext } from 'react';
import { OrderContext } from '../context/OrderContext';

export function useOrder() {
  const context = useContext(OrderContext);
  
  if (!context) {
    throw new Error('useOrder deve ser usado dentro de OrderProvider');
  }
  
  return context;
}
