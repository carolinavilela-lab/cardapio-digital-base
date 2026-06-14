import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import {
  ChevronLeft, ChevronDown, ChevronUp,
  Copy, Clock, MapPin, DollarSign, CreditCard, ExternalLink, Star,
} from 'lucide-react'
import { BottomNav } from '../components/home/BottomNav'
import { mockOrders } from '../data/pedidos'

// ─── helpers ────────────────────────────────────────────────────────────────

function fmt(n) {
  return 'R$ ' + n.toFixed(2).replace('.', ',')
}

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

// ─── countdown ──────────────────────────────────────────────────────────────

function useCountdown(initial) {
  const [s, setS] = useState(initial)
  useEffect(() => {
    const id = setInterval(() => setS(v => (v > 0 ? v - 1 : 0)), 1000)
    return () => clearInterval(id)
  }, [])
  const mm = Math.floor(s / 60)
  const ss = String(s % 60).padStart(2, '0')
  return `${mm}:${ss}`
}

// ─── timeline ────────────────────────────────────────────────────────────────

function Timeline({ events }) {
  return (
    <div className="flex flex-col">
      {events.map((ev, i) => (
        <div key={i} className="flex items-start gap-3">
          <div className="flex flex-col items-center shrink-0" style={{ width: 12 }}>
            <div
              className={`w-3 h-3 rounded-full mt-[2px] shrink-0 ${
                ev.done ? 'bg-primary' : 'border-2 border-neutral-300 bg-white'
              }`}
            />
            {i < events.length - 1 && (
              <div className={`w-px flex-1 min-h-[18px] ${ev.done ? 'bg-primary' : 'bg-neutral-200'}`} />
            )}
          </div>
          <p className={`font-brand text-[13px] pb-2 ${ev.done ? 'text-neutral-900' : 'text-neutral-700'}`}>
            {ev.time && <span className="font-semibold">{ev.time} – </span>}
            {ev.label}
          </p>
        </div>
      ))}
    </div>
  )
}

// ─── payment info col ────────────────────────────────────────────────────────

function PaymentCol({ order }) {
  if (order.paymentMethod === 'pix') return (
    <div className="flex flex-col gap-1">
      <img src="/icons/pix.svg" alt="Pix" className="w-6 h-6" />
      <span className="font-brand font-semibold text-[13px] text-neutral-900">Pix</span>
      <span className="font-brand text-[11px] text-neutral-700">Pago online pelo seu banco</span>
    </div>
  )
  if (order.paymentMethod === 'nupay') return (
    <div className="flex flex-col gap-1">
      <img src="/icons/nubank.svg" alt="NuPay" className="w-6 h-6 rounded-md" />
      <span className="font-brand font-semibold text-[13px] text-neutral-900 flex items-center gap-1">
        NuPay <ExternalLink size={10} className="text-neutral-700" />
      </span>
      <span className="font-brand text-[11px] text-neutral-700">Pago online pelo aplicativo</span>
    </div>
  )
  if (order.paymentMethod === 'cash') return (
    <div className="flex flex-col gap-1">
      <DollarSign size={22} className="text-neutral-700" />
      <span className="font-brand font-semibold text-[13px] text-neutral-900">Dinheiro</span>
      <span className="font-brand text-[11px] text-neutral-700">
        Troco para {fmt(order.changeFor || 0)}
      </span>
    </div>
  )
  if (order.paymentMethod === 'card') return (
    <div className="flex flex-col gap-1">
      <CreditCard size={22} className="text-neutral-700" />
      <span className="font-brand font-semibold text-[13px] text-neutral-900">Cartão</span>
      <span className="font-brand text-[11px] text-neutral-700">Mastercard</span>
    </div>
  )
  return null
}

// ─── itens + totais ──────────────────────────────────────────────────────────

function ItemsList({ order }) {
  return (
    <div className="flex flex-col gap-4">
      {order.items.map((item, i) => (
        <div key={i} className="flex gap-3">
          <img src={item.img} alt={item.name} className="w-12 h-12 rounded-lg object-cover shrink-0" />
          <div className="flex-1 min-w-0">
            <p className="font-brand font-bold text-[13px] text-neutral-900">{item.qty}x {item.name}</p>
            {item.options.map((opt, j) => (
              <p key={j} className="font-brand text-[12px] text-neutral-700">{opt}</p>
            ))}
            <div className="flex items-center gap-2 mt-1">
              <span className="font-brand font-bold text-[13px] text-neutral-900">{fmt(item.price)}</span>
              {item.oldPrice && (
                <span className="font-brand text-[12px] text-neutral-700 line-through">{fmt(item.oldPrice)}</span>
              )}
            </div>
          </div>
        </div>
      ))}

      <div className="h-px bg-neutral-100" />

      <div className="flex flex-col gap-1.5">
        <div className="flex justify-between">
          <span className="font-brand text-[13px] text-neutral-700">Subtotal</span>
          <span className="font-brand text-[13px] text-neutral-900">{fmt(order.subtotal)}</span>
        </div>
        <div className="flex justify-between">
          <span className="font-brand text-[13px] text-neutral-700">Taxa de entrega</span>
          <span className="font-brand text-[13px] text-neutral-900">{fmt(order.deliveryFee)}</span>
        </div>
        {order.convenienceFee != null && (
          <div className="flex justify-between">
            <span className="font-brand text-[13px] text-neutral-700 flex items-center gap-1">
              Taxa de conveniência
            </span>
            <span className="font-brand text-[13px] text-neutral-900">{fmt(order.convenienceFee)}</span>
          </div>
        )}
        <div className="flex justify-between mt-1">
          <span className="font-brand font-bold text-[14px] text-neutral-900">Total</span>
          <span className="font-brand font-bold text-[14px] text-neutral-900">{fmt(order.total)}</span>
        </div>
      </div>
    </div>
  )
}

// ─── seção detalhes ──────────────────────────────────────────────────────────

function DetailsSection({ order, collapsible, label = 'Detalhes do produto' }) {
  const [open, setOpen] = useState(true)

  return (
    <div className="bg-white rounded-xl overflow-hidden">
      <div className="px-4 py-4">
        {collapsible ? (
          <button
            onClick={() => setOpen(v => !v)}
            className="w-full flex items-center justify-between"
          >
            <span className="font-brand font-semibold text-[14px] text-neutral-900">{label}</span>
            {open
              ? <ChevronUp size={20} className="text-neutral-700" />
              : <ChevronDown size={20} className="text-neutral-700" />}
          </button>
        ) : (
          <span className="font-brand font-semibold text-[14px] text-neutral-900">{label}</span>
        )}
      </div>

      {open && (
        <div className="px-4 pb-4 flex flex-col gap-4">
          {/* endereço + pagamento */}
          <div className="grid grid-cols-2 divide-x divide-neutral-100">
            <div className="flex flex-col gap-1 pr-4">
              <MapPin size={22} className="text-neutral-700" />
              <span className="font-brand font-semibold text-[13px] text-neutral-900">Endereço de entrega</span>
              <span className="font-brand text-[11px] text-neutral-700">{order.address}</span>
            </div>
            <div className="pl-4">
              <PaymentCol order={order} />
            </div>
          </div>

          <div className="h-px bg-neutral-100" />
          <p className="font-brand font-semibold text-[13px] text-neutral-900">Itens do pedido</p>
          <ItemsList order={order} />
        </div>
      )}
    </div>
  )
}

// ─── seção status ────────────────────────────────────────────────────────────

function StatusSection({ order, showWhatsApp }) {
  return (
    <div className="bg-white rounded-xl px-4 py-4 flex flex-col gap-4">
      <p className="font-brand font-semibold text-[14px] text-neutral-900">Status do pedido</p>
      <span className="inline-flex items-center gap-1.5 self-start bg-primary-light text-primary rounded-full px-3 py-1.5">
        <Clock size={12} className="shrink-0" />
        <span className="font-brand font-medium text-[12px]">Entrega prevista entre {order.deliveryWindow}</span>
      </span>
      <Timeline events={order.timeline} />
      {showWhatsApp && (
        <button className="w-full flex items-center justify-center gap-2 py-[15px] rounded-lg bg-success text-white font-brand font-bold text-[14px] active:scale-[0.99] transition-transform">
          <img src="/icons/whatsapp.svg" alt="" className="w-5 h-5" />
          Continuar no WhatsApp
        </button>
      )}
    </div>
  )
}

// ─── bloco pix pendente ──────────────────────────────────────────────────────

function PixPendingBlock({ order }) {
  const time = useCountdown(104)
  const [copied, setCopied] = useState(false)
  const copy = () => {
    navigator.clipboard?.writeText(order.pixCode).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 2200)
  }

  return (
    <div className="bg-white rounded-xl px-4 py-5 flex flex-col gap-4">
      <div className="flex items-center gap-2">
        <img src="/icons/pix.svg" alt="Pix" className="w-6 h-6" />
        <span className="font-brand font-semibold text-[14px] text-neutral-900">Finalize o pagamento</span>
      </div>

      <div className="flex flex-col items-center gap-1">
        <p className="font-brand text-[13px] text-neutral-700">Pague em até</p>
        <p className="font-brand font-bold text-[44px] leading-none text-neutral-700">{time}</p>
      </div>

      <div>
        <p className="font-brand text-[13px] text-neutral-900 mb-2">
          Pague com <b className="font-bold">Pix copia e cola</b>:
        </p>
        <div className="flex items-center gap-2 px-3 py-3 rounded-lg border border-pix bg-white">
          <span className="flex-1 min-w-0 truncate font-brand text-[13px] text-neutral-900">
            {order.pixCode.slice(0, 32)}...
          </span>
          <button onClick={copy} className="shrink-0 text-pix">
            <Copy size={18} />
          </button>
        </div>
      </div>

      <button
        onClick={copy}
        className="w-full flex items-center justify-center gap-2 py-3.5 rounded-lg bg-pix text-white font-brand font-bold text-[14px] active:scale-[0.99] transition-transform"
      >
        <Copy size={16} /> {copied ? 'Código copiado!' : 'Copiar código'}
      </button>

      <button className="w-full flex items-center justify-center py-3.5 rounded-lg border border-neutral-300 font-brand font-semibold text-[14px] text-neutral-900 active:scale-[0.99] transition-transform">
        Já paguei
      </button>

      <button className="flex items-center justify-center gap-2 mx-auto">
        <img src="/icons/whatsapp.svg" alt="" className="w-4 h-4" />
        <span className="font-brand text-[13px] text-neutral-700 underline">Continuar com WhatsApp</span>
      </button>
    </div>
  )
}

// ─── bloco nupay pendente ────────────────────────────────────────────────────

function NuPayPendingBlock() {
  const time = useCountdown(269)

  return (
    <div className="bg-white rounded-xl px-4 py-5 flex flex-col gap-4">
      <div className="flex items-center gap-2">
        <img src="/icons/nubank.svg" alt="NuPay" className="w-6 h-6 rounded-md" />
        <span className="font-brand font-semibold text-[14px] text-neutral-900">Finalize o pagamento</span>
      </div>

      <div className="flex flex-col items-center gap-1">
        <p className="font-brand text-[13px] text-neutral-700">Pague em até</p>
        <p className="font-brand font-bold text-[44px] leading-none" style={{ color: '#820AD1' }}>{time}</p>
      </div>

      <button
        className="w-full flex items-center justify-center gap-3 py-3.5 rounded-lg text-white font-brand font-bold text-[14px] active:scale-[0.99] transition-transform"
        style={{ backgroundColor: '#820AD1' }}
      >
        <img src="/icons/nu-active.svg" alt="" className="w-6 h-6" />
        Ir para o pagamento
      </button>

      <p className="font-brand text-[12px] text-neutral-700 text-center">
        Utilize o aplicativo Nubank para concluir o pagamento
      </p>

      <div className="h-px bg-neutral-100" />

      <button className="font-brand text-[13px] text-neutral-700 text-center font-medium">
        Pagar de outra forma
      </button>
    </div>
  )
}

// ─── bloco avaliação ─────────────────────────────────────────────────────────

function RatingSection() {
  const [rating, setRating] = useState(0)
  return (
    <div className="bg-white rounded-xl px-4 py-5 flex flex-col items-center gap-3">
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map(i => (
          <button key={i} onClick={() => setRating(i)}>
            <Star
              size={28}
              className={i <= rating ? 'text-primary fill-primary' : 'text-neutral-300'}
            />
          </button>
        ))}
      </div>
      <p className="font-brand text-[14px] text-neutral-900 text-center">
        Gostou de pedir pelo cardápio digital?
      </p>
      <button className="w-full py-3 rounded-lg border border-primary font-brand font-semibold text-[14px] text-primary active:scale-[0.99] transition-transform">
        Avaliar minha experiência
      </button>
    </div>
  )
}

// ─── página ──────────────────────────────────────────────────────────────────

export function PedidoDetalhe() {
  const { id } = useParams()
  const navigate = useNavigate()
  const order = mockOrders.find(o => o.id === id)

  if (!order) {
    return (
      <div className="max-w-[440px] mx-auto flex flex-col items-center justify-center min-h-screen bg-neutral-100">
        <p className="font-brand text-neutral-700">Pedido não encontrado.</p>
        <button onClick={() => navigate('/pedidos')} className="mt-4 text-primary font-brand font-bold">Voltar</button>
      </div>
    )
  }

  const isPixPending   = order.paymentPending && order.paymentMethod === 'pix'
  const isNuPayPending = order.paymentPending && order.paymentMethod === 'nupay'
  const isPaid         = !order.paymentPending

  const headerTitle = isNuPayPending ? 'Pagamento' : `Pedido ${order.number}`

  return (
    <div className="max-w-[440px] mx-auto bg-neutral-100 min-h-screen flex flex-col">
      {/* header sticky */}
      <header className="sticky top-0 z-10 flex items-center justify-between px-4 py-3 bg-white border-b border-neutral-100 shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <button onClick={() => navigate('/pedidos')} className="text-neutral-900 active:scale-90 transition-transform shrink-0">
            <ChevronLeft size={22} />
          </button>
          <span className="font-brand font-medium text-[14px] text-neutral-900 truncate">{headerTitle}</span>
        </div>
        <StatusBadge label={order.statusLabel} variant={order.statusVariant} />
      </header>

      <div className="flex-1 overflow-y-auto px-4 py-4 pb-[80px] flex flex-col gap-4">
        {/* bloco pagamento pendente */}
        {isPixPending   && <PixPendingBlock order={order} />}
        {isNuPayPending && <NuPayPendingBlock />}

        {/* status */}
        <StatusSection
          order={order}
          showWhatsApp={isPaid}
        />

        {/* detalhes */}
        <DetailsSection
          order={order}
          collapsible={!isPixPending}
          label={isNuPayPending ? 'Detalhes do pedido' : 'Detalhes do produto'}
        />

        {/* avaliação (só pedidos pagos) */}
        {isPaid && <RatingSection />}
      </div>

      <BottomNav />
    </div>
  )
}
