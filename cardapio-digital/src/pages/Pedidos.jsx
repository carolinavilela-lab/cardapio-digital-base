import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Clock, Copy } from 'lucide-react'
import { BottomNav } from '../components/home/BottomNav'
import { mockOrders } from '../data/pedidos'

function StatusBadge({ label, variant }) {
  const cls = {
    pix: 'bg-pix text-white',
    primary: 'bg-primary text-white',
    neutral: 'bg-neutral-700 text-white',
  }[variant] || 'bg-neutral-700 text-white'
  return (
    <span className={`font-brand font-medium text-[11px] leading-none px-2 py-1 rounded shrink-0 ${cls}`}>
      {label}
    </span>
  )
}

function PixTimer() {
  const [s, setS] = useState(293)
  useEffect(() => {
    const id = setInterval(() => setS(v => (v > 0 ? v - 1 : 0)), 1000)
    return () => clearInterval(id)
  }, [])
  const mm = Math.floor(s / 60)
  const ss = String(s % 60).padStart(2, '0')
  return <span className="font-brand font-bold text-[13px] text-neutral-900">{mm}:{ss}</span>
}

function fmt(n) {
  return 'R$ ' + n.toFixed(2).replace('.', ',')
}

function PixPendingCard({ order, onNav }) {
  const [copied, setCopied] = useState(false)
  const copy = () => {
    navigator.clipboard?.writeText(order.pixCode).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 2200)
  }

  return (
    <div className="bg-white rounded-xl overflow-hidden">
      <button onClick={() => onNav(order.id)} className="w-full flex items-center justify-between px-4 pt-4 pb-3">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-brand font-bold text-[15px] text-neutral-900">{order.number}</span>
          <StatusBadge label={order.statusLabel} variant={order.statusVariant} />
        </div>
        <ChevronRight size={20} className="text-neutral-700 shrink-0" />
      </button>

      <div className="px-4 pb-4 flex flex-col gap-3">
        <p className="font-brand text-[13px] text-neutral-900">
          Pague com <b className="font-bold">Pix copia e cola</b>:
        </p>

        <div className="flex items-center gap-2 px-3 py-2.5 rounded-lg border border-pix bg-white">
          <span className="flex-1 min-w-0 truncate font-brand text-[13px] text-neutral-900">
            {order.pixCode.slice(0, 32)}...
          </span>
          <button onClick={copy} className="shrink-0 text-pix active:scale-90 transition-transform">
            <Copy size={18} />
          </button>
        </div>

        <button
          onClick={copy}
          className="w-full flex items-center justify-center gap-2 py-3 rounded-lg bg-pix text-white font-brand font-bold text-[14px] active:scale-[0.99] transition-transform"
        >
          <Copy size={16} /> {copied ? 'Código copiado!' : 'Copiar código'}
        </button>

        <div className="flex flex-col gap-0.5">
          <div className="flex items-center gap-1.5">
            <Clock size={13} className="text-neutral-700 shrink-0" />
            <span className="font-brand text-[13px] text-neutral-700">Tempo restante </span>
            <PixTimer />
          </div>
          <p className="font-brand text-[13px] text-neutral-700">
            Pague em <b className="font-bold">5 minutos</b> antes do pedido ser cancelado.
          </p>
        </div>

        <div className="h-px bg-neutral-100" />

        <p className="font-brand text-[13px] text-neutral-700">Em {order.date}</p>
        <div className="bg-neutral-100 rounded-lg px-3 py-2.5 flex flex-col gap-0.5">
          {order.items.map((item, i) => (
            <p key={i} className="font-brand text-[13px] text-neutral-900">{item.qty}x {item.name}</p>
          ))}
        </div>
        <div className="flex items-center justify-between">
          <span className="font-brand font-bold text-[14px] text-neutral-900">Total</span>
          <span className="font-brand font-bold text-[14px] text-neutral-900">{fmt(order.total)}</span>
        </div>
      </div>
    </div>
  )
}

function OrderCard({ order, onNav }) {
  return (
    <div className="bg-white rounded-xl overflow-hidden">
      <button onClick={() => onNav(order.id)} className="w-full flex items-center justify-between px-4 pt-4 pb-3">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-brand font-bold text-[15px] text-neutral-900">{order.number}</span>
          <StatusBadge label={order.statusLabel} variant={order.statusVariant} />
        </div>
        <ChevronRight size={20} className="text-neutral-700 shrink-0" />
      </button>

      <div className="px-4 pb-4 flex flex-col gap-3">
        <p className="font-brand text-[13px] text-neutral-700">Em {order.date}</p>
        <div className="bg-neutral-100 rounded-lg px-3 py-2.5 flex flex-col gap-0.5">
          {order.items.map((item, i) => (
            <p key={i} className="font-brand text-[13px] text-neutral-900">{item.qty}x {item.name}</p>
          ))}
        </div>
        <div className="flex items-center justify-between">
          <span className="font-brand font-bold text-[14px] text-neutral-900">Total</span>
          <span className="font-brand font-bold text-[14px] text-neutral-900">{fmt(order.total)}</span>
        </div>
        {order.showWhatsApp && (
          <button className="w-full flex items-center justify-center gap-2 py-3 rounded-lg bg-success text-white font-brand font-bold text-[14px] active:scale-[0.99] transition-transform">
            <img src="/icons/whatsapp.svg" alt="" className="w-5 h-5" />
            Continuar no WhatsApp
          </button>
        )}
      </div>
    </div>
  )
}

export function Pedidos() {
  const navigate = useNavigate()
  const [tab, setTab] = useState('andamento')
  const filtered = mockOrders.filter(o => o.tab === tab)

  return (
    <div className="max-w-[440px] mx-auto bg-neutral-100 min-h-screen flex flex-col">
      <header className="flex items-center gap-2 px-4 py-3 bg-white border-b border-neutral-100 shrink-0">
        <button onClick={() => navigate('/')} className="text-neutral-900 active:scale-90 transition-transform">
          <ChevronLeft size={22} />
        </button>
        <span className="font-brand font-medium text-[14px] text-neutral-900">Meus pedidos</span>
      </header>

      <div className="flex bg-white border-b border-neutral-100 shrink-0">
        {[
          { id: 'andamento', label: 'Em andamento' },
          { id: 'finalizados', label: 'Finalizados' },
        ].map(t => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className="relative shrink-0 px-4 py-3 font-brand font-medium text-[14px]"
            style={{ color: tab === t.id ? '#D1102D' : '#2A2A2A' }}
          >
            {t.label}
            {tab === t.id && (
              <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-primary rounded-full" />
            )}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4 pb-[136px] flex flex-col gap-4">
        {filtered.map(order =>
          order.paymentPending && order.paymentMethod === 'pix'
            ? <PixPendingCard key={order.id} order={order} onNav={id => navigate(`/pedidos/${id}`)} />
            : <OrderCard key={order.id} order={order} onNav={id => navigate(`/pedidos/${id}`)} />
        )}
      </div>

      <div className="fixed bottom-[56px] left-1/2 -translate-x-1/2 w-full max-w-[440px] z-20 bg-white border-t border-neutral-100 p-4">
        <button
          onClick={() => navigate('/identificacao')}
          className="w-full flex items-center justify-center py-4 rounded-lg bg-primary text-white font-brand font-bold text-[14px] active:scale-[0.99] transition-transform"
        >
          Identifique-se
        </button>
      </div>

      <BottomNav />
    </div>
  )
}
