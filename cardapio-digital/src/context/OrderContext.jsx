import { createContext, useContext, useState } from 'react'

const OrderContext = createContext(null)

export function OrderProvider({ children }) {
  const [customer, setCustomerState] = useState(() => {
    try {
      const saved = localStorage.getItem('customer')
      return saved ? JSON.parse(saved) : { name: '', phone: '' }
    } catch { return { name: '', phone: '' } }
  })

  const setCustomer = (c) => {
    setCustomerState(c)
    try { localStorage.setItem('customer', JSON.stringify(c)) } catch {}
  }
  const [delivery, setDelivery] = useState({ type: 'delivery', address: '' })
  const [payment, setPayment] = useState({ method: '' })
  const [orderId, setOrderId] = useState(null)
  const [addressDraft, setAddressDraft] = useState(null) // bairro selecionado durante cadastro
  const [newAddress, setNewAddress] = useState(null) // endereço cadastrado p/ pré-selecionar no checkout
  const [orderTotal, setOrderTotal] = useState(0) // total final do pedido
  const [cashbackEarned, setCashbackEarned] = useState(0) // cashback a receber

  const reset = () => {
    setCustomerState({ name: '', phone: '' })
    try { localStorage.removeItem('customer') } catch {}
    setDelivery({ type: 'delivery', address: '' })
    setPayment({ method: '' })
    setOrderId(null)
  }

  const placeOrder = () => {
    const id = `#${Math.floor(10000 + Math.random() * 90000)}`
    setOrderId(id)
    return id
  }

  return (
    <OrderContext.Provider value={{ customer, setCustomer, delivery, setDelivery, payment, setPayment, orderId, placeOrder, reset, addressDraft, setAddressDraft, newAddress, setNewAddress, orderTotal, setOrderTotal, cashbackEarned, setCashbackEarned }}>
      {children}
    </OrderContext.Provider>
  )
}

export const useOrder = () => {
  const ctx = useContext(OrderContext)
  if (!ctx) throw new Error('useOrder must be inside OrderProvider')
  return ctx
}
