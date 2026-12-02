import { createContext, useContext, useState, useEffect } from 'react'
import { PIX_CODE } from '../data/constants'
import {
  ONLINE_METHODS,
  buildMilestones, advanceOrder,
  makeDeliveryWindow, makeTimeline, formatDate, ensureMilestones,
} from '../utils/orderTimeline'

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

  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem('user_orders')
      return saved ? ensureMilestones(JSON.parse(saved)) : []
    } catch { return [] }
  })

  const [delivery, setDelivery]           = useState({ type: 'delivery', address: '' })
  const [payment, setPayment]             = useState({ method: '' })
  const [orderId, setOrderId]             = useState(null)
  const [addressDraft, setAddressDraft]   = useState(null)
  const [newAddress, setNewAddress]       = useState(null)
  const [orderTotal, setOrderTotal]       = useState(0)
  const [cashbackEarned, setCashbackEarned] = useState(0)

  // Cartões de crédito cadastrados (iFood Pago) e se o telefone já passou pelo OTP
  const [savedCards, setSavedCards] = useState(() => {
    try { return JSON.parse(localStorage.getItem('saved_cards')) || [] } catch { return [] }
  })
  const addSavedCard = (card) => {
    setSavedCards((prev) => {
      const next = [card, ...prev.filter((c) => c.id !== card.id)]
      try { localStorage.setItem('saved_cards', JSON.stringify(next)) } catch { /* sem storage */ }
      return next
    })
  }
  // Telefone (só dígitos) que passou pelo OTP. Trocar o número na identificação exige OTP de novo.
  const [verifiedPhone, setVerifiedPhoneState] = useState(() => {
    try { return localStorage.getItem('verified_phone') || '' } catch { return '' }
  })
  const setVerifiedPhone = (phone) => {
    const d = (phone || '').replace(/\D/g, '')
    setVerifiedPhoneState(d)
    try { localStorage.setItem('verified_phone', d) } catch { /* sem storage */ }
  }

  useEffect(() => {
    try { localStorage.setItem('user_orders', JSON.stringify(orders)) } catch { /* sem storage */ }
  }, [orders])

  // advance order statuses every 2s — only while there are active orders
  const activeOrders = orders.filter(o => o.tab === 'andamento')
  useEffect(() => {
    if (activeOrders.length === 0) return
    const tick = () => {
      const now = Date.now()
      setOrders(prev => {
        let changed = false
        const next = prev.map(o => {
          const updated = advanceOrder(o, now)
          if (updated !== o) changed = true
          return updated
        })
        return changed ? next : prev
      })
    }
    tick()
    const id = setInterval(tick, 2000)
    return () => clearInterval(id)
  }, [activeOrders.length])

  const reset = () => {
    setCustomerState({ name: '', phone: '' })
    try { localStorage.removeItem('customer') } catch {}
    setDelivery({ type: 'delivery', address: '' })
    setPayment({ method: '' })
    setOrderId(null)
  }

  const placeOrder = (data) => {
    const numId = String(Math.floor(10000 + Math.random() * 90000))
    const now = Date.now()
    const isOnline = ONLINE_METHODS.includes(data.paymentMethod)
    const paymentPending = isOnline && (data.paymentMethod === 'pix' || data.paymentMethod === 'nupay')

    const newOrder = {
      id: numId,
      number: `#${numId}`,
      createdAt: now,
      milestones: buildMilestones(now, isOnline),
      tab: 'andamento',
      statusLabel: paymentPending ? 'Aguardando pagamento' : 'Em produção',
      statusVariant: paymentPending ? (data.paymentMethod === 'nupay' ? 'nupay' : 'pix') : 'primary',
      paymentMethod: data.paymentMethod,
      paymentSubtitle: data.paymentSubtitle || '',
      deliveryKind: data.deliveryKind || 'address',
      paymentPending,
      pixCode: PIX_CODE,
      address: data.address,
      items: data.items.map(i => ({
        name: i.name,
        qty: i.qty,
        price: i.unitPrice,
        img: i.image,
        options: (i.options || []).flatMap(opt =>
          opt && typeof opt === 'object' && opt.items
            ? opt.items.map(it => `${opt.groupName}: ${it.name}`)
            : [String(opt)]
        ),
      })),
      subtotal: data.subtotal,
      deliveryFee: data.deliveryFee,
      convenienceFee: data.convenienceFee,
      total: data.total,
      deliveryWindow: makeDeliveryWindow(),
      date: formatDate(new Date(now)),
      timeline: makeTimeline(paymentPending),
      showWhatsApp: !paymentPending,
    }

    setOrders(prev => [newOrder, ...prev])
    setOrderId(numId)
    return numId
  }

  const isIdentified = !!(customer?.name && customer?.phone)

  return (
    <OrderContext.Provider value={{
      customer, setCustomer, isIdentified,
      orders, setOrders,
      delivery, setDelivery,
      payment, setPayment,
      orderId, placeOrder, reset,
      addressDraft, setAddressDraft,
      newAddress, setNewAddress,
      orderTotal, setOrderTotal,
      cashbackEarned, setCashbackEarned,
      savedCards, addSavedCard, verifiedPhone, setVerifiedPhone,
    }}>
      {children}
    </OrderContext.Provider>
  )
}

export const useOrder = () => {
  const ctx = useContext(OrderContext)
  if (!ctx) throw new Error('useOrder must be inside OrderProvider')
  return ctx
}

export const useCustomer = () => {
  const { customer, setCustomer, isIdentified } = useOrder()
  return { customer, setCustomer, isIdentified }
}

export const useOrders = () => {
  const { orders, setOrders, placeOrder, orderId } = useOrder()
  return { orders, setOrders, placeOrder, orderId }
}
