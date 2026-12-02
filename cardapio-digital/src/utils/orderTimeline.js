const PAYMENT_MS    = 30 * 1000
const PRODUCTION_MS = 10 * 1000
const DELIVERY_MS   = 10 * 1000

export const ONLINE_METHODS = ['pix', 'nupay', 'gpay', 'applepay', 'ifood', 'credito']

export function buildMilestones(createdAt, isOnline) {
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

export function advanceOrder(order, now) {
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

export function makeDeliveryWindow() {
  const now = new Date()
  const lo = new Date(now.getTime() + 25 * 60 * 1000)
  const hi = new Date(now.getTime() + 45 * 60 * 1000)
  const fmt = (d) => `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
  return `${fmt(lo)} - ${fmt(hi)}`
}

export function makeTimeline(paymentPending) {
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

export function formatDate(d) {
  const dd  = String(d.getDate()).padStart(2, '0')
  const mm  = String(d.getMonth() + 1).padStart(2, '0')
  const yyyy = d.getFullYear()
  const hh  = String(d.getHours()).padStart(2, '0')
  const min = String(d.getMinutes()).padStart(2, '0')
  return `${dd}/${mm}/${yyyy} às ${hh}:${min}`
}

export function ensureMilestones(orders) {
  return orders.map(o => {
    if (o.milestones) return o
    const isOnline = ONLINE_METHODS.includes(o.paymentMethod)
    return { ...o, milestones: buildMilestones(o.createdAt || Date.now(), isOnline) }
  })
}
