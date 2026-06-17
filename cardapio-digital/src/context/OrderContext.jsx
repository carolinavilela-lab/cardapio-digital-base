import { createContext, useContext, useState, useEffect } from 'react'
import { PIX_CODE } from '../data/pedidos'

const OrderContext = createContext(null)

const PAYMENT_MS    = 30 * 1000       // 30 s aguardando pagamento (pix/nupay)
const PRODUCTION_MS = 10 * 1000      // 10 s em produção
const DELIVERY_MS   = 10 * 1000      // 10 s saiu para entrega

const ONLINE_METHODS = ['pix', 'nupay', 'gpay', 'applepay', 'ifood']

function buildMilestones(createdAt, isOnline) {
  const productionAt = createdAt + (isOnline ? PAYMENT_MS : 0)
  const deliveredAt  = productionAt + PRODUCTION_MS
  const finalizedAt  = deliveredAt + DELIVERY_MS
  return { productionAt, deliveredAt, finalizedAt }
}

function fmtTime(ts) {
  const d = new Date(ts)
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
}

function buildPhaseTimeline(phase, milestones, isOnline, baseTime) {
  const t = (ts) => fmtTime(ts)
  const entries = [{ time: baseTime, label: 'Pedido realizado', done: true }]

  if (isOnline) {
    entries.push({ time: baseTime, label: 'Aguardando pagamento', done: true })
  }

  const approved = ['producao', 'saiu', 'finalizado'].includes(phase)
  entries.push({ time: approved ? t(milestones.productionAt) : null, label: 'Pagamento aprovado', done: approved })

  if (approved) {
    const prodDone = ['saiu', 'finalizado'].includes(phase)
    entries.push({ time: prodDone ? t(milestones.deliveredAt) : null, label: 'Em produção', done: prodDone })
  }

  if (['saiu', 'finalizado'].includes(phase)) {
    const saiuDone = phase === 'finalizado'
    entries.push({ time: saiuDone ? t(milestones.finalizedAt) : null, label: 'Saiu para entrega', done: saiuDone })
  }

  if (phase === 'finalizado') {
    entries.push({ time: t(milestones.finalizedAt), label: 'Finalizado', done: true })
  }

  return entries
}

function advanceOrder(order, now) {
  const m = order.milestones
  if (!m) return order

  let targetPhase
  if (now >= m.finalizedAt)       targetPhase = 'finalizado'
  else if (now >= m.deliveredAt)  targetPhase = 'saiu'
  else if (now >= m.productionAt) targetPhase = 'producao'
  else                            targetPhase = 'aguardando'

  const labelToPhase = {
    'Aguardando pagamento': 'aguardando',
    'Em produção':          'producao',
    'Saiu para entrega':    'saiu',
    'Finalizado':           'finalizado',
  }
  const currentPhase = labelToPhase[order.statusLabel] || 'aguardando'
  if (targetPhase === currentPhase) return order

  const isOnline = ONLINE_METHODS.includes(order.paymentMethod)
  const baseTime = order.timeline[0]?.time || fmtTime(now)
  const timeline = buildPhaseTimeline(targetPhase, m, isOnline, baseTime)

  switch (targetPhase) {
    case 'producao':
      return { ...order, statusLabel: 'Em produção', statusVariant: 'primary', paymentPending: false, showWhatsApp: true, tab: 'andamento', timeline }
    case 'saiu':
      return { ...order, statusLabel: 'Saiu para entrega', statusVariant: 'saiu', paymentPending: false, showWhatsApp: true, tab: 'andamento', timeline }
    case 'finalizado':
      return { ...order, statusLabel: 'Finalizado', statusVariant: 'neutral', paymentPending: false, showWhatsApp: false, tab: 'finalizados', timeline }
    default:
      return order
  }
}

function makeDeliveryWindow() {
  const now = new Date()
  const lo = new Date(now.getTime() + 25 * 60 * 1000)
  const hi = new Date(now.getTime() + 45 * 60 * 1000)
  const fmt = (d) => `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
  return `${fmt(lo)} - ${fmt(hi)}`
}

function makeTimeline(paymentPending) {
  const t = fmtTime(Date.now())
  if (paymentPending) {
    return [
      { time: t, label: 'Pedido realizado', done: true },
      { time: t, label: 'Aguardando pagamento', done: true },
      { time: null, label: 'Pagamento aprovado', done: false },
    ]
  }
  return [
    { time: t, label: 'Pedido realizado', done: true },
    { time: t, label: 'Aguardando pagamento', done: true },
    { time: t, label: 'Pagamento aprovado', done: true },
    { time: null, label: 'Em produção', done: false },
  ]
}

function formatDate(d) {
  const dd = String(d.getDate()).padStart(2, '0')
  const mm = String(d.getMonth() + 1).padStart(2, '0')
  const yyyy = d.getFullYear()
  const hh = String(d.getHours()).padStart(2, '0')
  const min = String(d.getMinutes()).padStart(2, '0')
  return `${dd}/${mm}/${yyyy} às ${hh}:${min}`
}

// migrate orders loaded from localStorage that lack milestones
function ensureMilestones(orders) {
  return orders.map(o => {
    if (o.milestones) return o
    const isOnline = ONLINE_METHODS.includes(o.paymentMethod)
    return { ...o, milestones: buildMilestones(o.createdAt || Date.now(), isOnline) }
  })
}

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

  const [delivery, setDelivery] = useState({ type: 'delivery', address: '' })
  const [payment, setPayment] = useState({ method: '' })
  const [orderId, setOrderId] = useState(null)
  const [addressDraft, setAddressDraft] = useState(null)
  const [newAddress, setNewAddress] = useState(null)
  const [orderTotal, setOrderTotal] = useState(0)
  const [cashbackEarned, setCashbackEarned] = useState(0)

  useEffect(() => {
    try { localStorage.setItem('user_orders', JSON.stringify(orders)) } catch {}
  }, [orders])

  // advance order statuses every 2s
  useEffect(() => {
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
  }, [])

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
