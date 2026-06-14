// src/context/CartContext.jsx
import React, { createContext, useReducer, useCallback } from 'react';

export const CartContext = createContext();

const initialState = {
  items: [],
  total: 0,
};

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existingItem = state.items.find(
        item => item.id === action.payload.id && 
                 JSON.stringify(item.extras) === JSON.stringify(action.payload.extras)
      );

      let newItems;
      if (existingItem) {
        newItems = state.items.map(item =>
          item.id === action.payload.id &&
          JSON.stringify(item.extras) === JSON.stringify(action.payload.extras)
            ? { ...item, qty: item.qty + action.payload.qty }
            : item
        );
      } else {
        newItems = [...state.items, action.payload];
      }

      return {
        ...state,
        items: newItems,
        total: calculateTotal(newItems),
      };
    }

    case 'REMOVE_ITEM': {
      const newItems = state.items.filter((_, index) => index !== action.payload);
      return {
        ...state,
        items: newItems,
        total: calculateTotal(newItems),
      };
    }

    case 'UPDATE_QUANTITY': {
      const newItems = state.items.map((item, index) =>
        index === action.payload.index
          ? { ...item, qty: action.payload.qty }
          : item
      );
      return {
        ...state,
        items: newItems,
        total: calculateTotal(newItems),
      };
    }

    case 'CLEAR_CART':
      return initialState;

    default:
      return state;
  }
}

function calculateTotal(items) {
  return items.reduce((sum, item) => {
    const itemPrice = item.price * item.qty;
    const extrasPrice = (item.extras || []).reduce((extSum, extra) => extSum + (extra.price || 0), 0) * item.qty;
    return sum + itemPrice + extrasPrice;
  }, 0);
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  const addItem = useCallback((product, qty = 1, extras = []) => {
    dispatch({
      type: 'ADD_ITEM',
      payload: {
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        qty,
        extras,
      },
    });
  }, []);

  const removeItem = useCallback((index) => {
    dispatch({ type: 'REMOVE_ITEM', payload: index });
  }, []);

  const updateQuantity = useCallback((index, qty) => {
    if (qty <= 0) {
      removeItem(index);
    } else {
      dispatch({ type: 'UPDATE_QUANTITY', payload: { index, qty } });
    }
  }, [removeItem]);

  const clearCart = useCallback(() => {
    dispatch({ type: 'CLEAR_CART' });
  }, []);

  const value = {
    items: state.items,
    total: state.total,
    cartCount: state.items.reduce((sum, item) => sum + item.qty, 0),
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
