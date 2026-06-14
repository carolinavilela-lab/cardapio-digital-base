// src/context/OrderContext.jsx
import React, { createContext, useReducer, useCallback } from 'react';

export const OrderContext = createContext();

const initialState = {
  customer: {
    phone: '',
    name: '',
  },
  delivery: {
    type: null, // 'delivery', 'pickup', 'local'
    address: {
      street: '',
      number: '',
      complement: '',
      neighborhood: '',
      city: '',
      state: '',
      zipCode: '',
    },
  },
  payment: {
    method: null, // 'pix', 'nupay', 'gpt', 'applepay', 'credit', 'debit', 'cash'
    online: true,
  },
  notes: '',
};

function orderReducer(state, action) {
  switch (action.type) {
    case 'SET_CUSTOMER':
      return {
        ...state,
        customer: { ...state.customer, ...action.payload },
      };

    case 'SET_DELIVERY_TYPE':
      return {
        ...state,
        delivery: {
          ...state.delivery,
          type: action.payload,
        },
      };

    case 'SET_ADDRESS':
      return {
        ...state,
        delivery: {
          ...state.delivery,
          address: { ...state.delivery.address, ...action.payload },
        },
      };

    case 'SET_PAYMENT_METHOD':
      return {
        ...state,
        payment: {
          method: action.payload.method,
          online: action.payload.online,
        },
      };

    case 'SET_NOTES':
      return {
        ...state,
        notes: action.payload,
      };

    case 'RESET_ORDER':
      return initialState;

    default:
      return state;
  }
}

export function OrderProvider({ children }) {
  const [state, dispatch] = useReducer(orderReducer, initialState);

  const setCustomer = useCallback((customer) => {
    dispatch({ type: 'SET_CUSTOMER', payload: customer });
  }, []);

  const setDeliveryType = useCallback((type) => {
    dispatch({ type: 'SET_DELIVERY_TYPE', payload: type });
  }, []);

  const setAddress = useCallback((address) => {
    dispatch({ type: 'SET_ADDRESS', payload: address });
  }, []);

  const setPaymentMethod = useCallback((method, online) => {
    dispatch({
      type: 'SET_PAYMENT_METHOD',
      payload: { method, online },
    });
  }, []);

  const setNotes = useCallback((notes) => {
    dispatch({ type: 'SET_NOTES', payload: notes });
  }, []);

  const resetOrder = useCallback(() => {
    dispatch({ type: 'RESET_ORDER' });
  }, []);

  const value = {
    customer: state.customer,
    delivery: state.delivery,
    payment: state.payment,
    notes: state.notes,
    setCustomer,
    setDeliveryType,
    setAddress,
    setPaymentMethod,
    setNotes,
    resetOrder,
  };

  return <OrderContext.Provider value={value}>{children}</OrderContext.Provider>;
}
