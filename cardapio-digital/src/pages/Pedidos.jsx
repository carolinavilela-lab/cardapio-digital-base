import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Clock, Copy, ClipboardList } from 'lucide-react'
import { BottomNav } from '../components/home/BottomNav'
import { WhatsAppIcon } from '../components/ui/WhatsAppIcon'
import { useOrder } from '../context/OrderContext'

function StatusBadge({ label, variant }) {
  const cls = {
    pix: 'bg-pix text-white',
    nupay: 'bg-nubank text-white',
    primary: 'bg-primary text-white',
    saiu: 'bg-success text-white',
    neutral: 'bg-neutral-700 text-white',
  }[variant] || 'bg-neutral-700 text-white'
  return (
    <span className={`font-brand font-medium text-[11px] leading-none px-2 py-1 rounded shrink-0 ${cls}`}>
      {label}
    </span>
  )
}

function PixTimer() {
  const [s, setS] = useState(300)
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
        <span className="font-brand font-bold text-[15px] text-neutral-900">{order.number}</span>
        <div className="flex items-center gap-2">
          <StatusBadge label={order.statusLabel} variant={order.statusVariant} />
          <ChevronRight size={20} className="text-neutral-700 shrink-0" />
        </div>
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

        <div className="flex flex-col gap-0.5 items-center text-center">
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
        <div className="border border-neutral-100 rounded-lg px-3 py-2.5 flex flex-col gap-0.5">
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
        <span className="font-brand font-bold text-[15px] text-neutral-900">{order.number}</span>
        <div className="flex items-center gap-2">
          <StatusBadge label={order.statusLabel} variant={order.statusVariant} />
          <ChevronRight size={20} className="text-neutral-700 shrink-0" />
        </div>
      </button>

      <div className="px-4 pb-4 flex flex-col gap-3">
        <p className="font-brand text-[13px] text-neutral-700">Em {order.date}</p>
        <div className="border border-neutral-100 rounded-lg px-3 py-2.5 flex flex-col gap-0.5">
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
            <WhatsAppIcon className="w-5 h-5" />
            Continuar no WhatsApp
          </button>
        )}
      </div>
    </div>
  )
}

export function Pedidos() {
  const navigate = useNavigate()
  const { isIdentified, orders } = useOrder()
  const [tab, setTab] = useState('andamento')
  const filtered = orders.filter(o => o.tab === tab)

  return (
    <div className="max-w-[440px] mx-auto bg-neutral-100 min-h-screen flex flex-col">
      <header className="flex items-center gap-2 px-4 py-3 bg-white border-b border-neutral-100 shrink-0">
        <button onClick={() => navigate('/')} className="text-neutral-900 active:scale-90 transition-transform">
          <ChevronLeft size={22} />
        </button>
        <span className="font-brand font-medium text-[14px] text-neutral-900">Meus pedidos</span>
      </header>

      {!isIdentified ? (
        <div className="flex-1 flex flex-col items-center justify-center px-8 pb-24 gap-4 text-center">
          <div className="w-20 h-20 rounded-full bg-neutral-100 flex items-center justify-center">
            <ClipboardList size={32} className="text-neutral-400" />
          </div>
          <div className="flex flex-col gap-1">
            <p className="font-brand font-bold text-[16px] text-neutral-900">Faça login para ver seus pedidos</p>
            <p className="font-brand text-[13px] text-neutral-700">Identifique-se para acompanhar seus pedidos e histórico de compras.</p>
          </div>
          <button
            onClick={() => navigate('/identificacao?returnTo=/pedidos')}
            className="w-full py-4 rounded-lg bg-primary text-white font-brand font-extrabold text-[14px] active:scale-[0.99] transition-transform"
          >
            Identifique-se
          </button>
        </div>
      ) : (
        <>
          <div className="flex items-center gap-6 h-12 px-4 py-2 bg-white border-b border-neutral-100 shrink-0 overflow-x-auto hide-scrollbar">
            {[
              { id: 'andamento', label: 'Em andamento' },
              { id: 'finalizados', label: 'Finalizados' },
            ].map(t => {
              const active = tab === t.id
              return (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id)}
                  className="shrink-0 flex flex-col items-center gap-[2px] h-6 justify-center"
                >
                  <span className={`font-brand font-bold text-[12px] leading-none whitespace-nowrap ${active ? 'text-primary' : 'text-neutral-700'}`}>
                    {t.label}
                  </span>
                  <span className={`h-[2px] w-6 rounded-full ${active ? 'bg-primary' : 'bg-transparent'}`} />
                </button>
              )
            })}
          </div>

          <div className="flex-1 overflow-y-auto px-4 py-4 pb-[136px] flex flex-col gap-4">
            {filtered.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center gap-3 text-center py-16">
                <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center">
                  <ClipboardList size={28} className="text-neutral-300" />
                </div>
                <p className="font-brand font-bold text-[14px] text-neutral-900">
                  {tab === 'andamento' ? 'Nenhum pedido em andamento' : 'Nenhum pedido finalizado'}
                </p>
                <p className="font-brand text-[12px] text-neutral-500 max-w-[220px]">
                  {tab === 'andamento' ? 'Seus pedidos ativos aparecerão aqui.' : 'Seus pedidos concluídos aparecerão aqui.'}
                </p>
                {tab === 'andamento' && (
                  <button
                    onClick={() => navigate('/')}
                    className="mt-2 px-6 py-2.5 rounded-lg bg-primary text-white font-brand font-bold text-[13px] active:scale-[0.99] transition-transform"
                  >
                    Ver cardápio
                  </button>
                )}
              </div>
            ) : filtered.map(order =>
              order.paymentPending && order.paymentMethod === 'pix'
                ? <PixPendingCard key={order.id} order={order} onNav={id => navigate(`/pedidos/${id}`)} />
                : <OrderCard key={order.id} order={order} onNav={id => navigate(`/pedidos/${id}`)} />
            )}
          </div>
        </>
      )}

      <BottomNav />
    </div>
  )
}
