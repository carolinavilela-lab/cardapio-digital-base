import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import {
  ChevronLeft, ChevronDown, ChevronUp,
  Copy, Clock, MapPin, DollarSign, CreditCard, ExternalLink, Star, Store, Utensils,
} from 'lucide-react'
import { WhatsAppIcon } from '../components/ui/WhatsAppIcon'
import { BottomNav } from '../components/home/BottomNav'
import { useOrder } from '../context/OrderContext'

// ─── helpers ────────────────────────────────────────────────────────────────

function fmt(n) {
  return 'R$ ' + n.toFixed(2).replace('.', ',')
}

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

// ─── countdown ──────────────────────────────────────────────────────────────

function useCountdown(initial) {
  const [s, setS] = useState(initial)
  useEffect(() => {
    const id = setInterval(() => setS(v => (v > 0 ? v - 1 : 0)), 1000)
    return () => clearInterval(id)
  }, [])
  return s
}

function CircularTimer({ seconds, total = 299 }) {
  const r = 70
  const c = 2 * Math.PI * r
  const offset = c * (1 - seconds / total)
  const mm = String(Math.floor(seconds / 60)).padStart(1, '0')
  const ss = String(seconds % 60).padStart(2, '0')
  return (
    <div className="relative w-[136px] h-[136px]">
      <svg className="w-full h-full -rotate-90" viewBox="0 0 160 160">
        <circle cx="80" cy="80" r={r} fill="none" stroke="#EBEBEB" strokeWidth="10" />
        <circle cx="80" cy="80" r={r} fill="none" stroke="#37B4AA" strokeWidth="10" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={offset} />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center font-brand font-bold text-[32px] text-neutral-700">
        {mm}:{ss}
      </span>
    </div>
  )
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
  const sub = order.paymentSubtitle || ''
  switch (order.paymentMethod) {
    case 'pix':
      return (
        <div className="flex flex-col items-center gap-1">
          <img src="/icons/pix.svg" alt="Pix" className="w-6 h-6" />
          <span className="font-brand font-semibold text-[13px] text-neutral-900">Pix</span>
          <span className="font-brand text-[11px] text-neutral-700 text-center">Pago online pelo seu banco</span>
        </div>
      )
    case 'nupay':
      return (
        <div className="flex flex-col items-center gap-1">
          <img src="/icons/nubank.svg" alt="NuPay" className="w-6 h-6 rounded-md" />
          <span className="font-brand font-semibold text-[13px] text-neutral-900 flex items-center gap-1">
            NuPay <ExternalLink size={10} className="text-neutral-700" />
          </span>
          <span className="font-brand text-[11px] text-neutral-700 text-center">Pago online pelo aplicativo</span>
        </div>
      )
    case 'ifood':
      return (
        <div className="flex flex-col items-center gap-1">
          <img src="/icons/pagarcomifood.svg" alt="iFood" className="w-8 h-6 object-contain" />
          <span className="font-brand font-semibold text-[13px] text-neutral-900">Pagar com iFood</span>
          <span className="font-brand text-[11px] text-neutral-700 text-center">Pago online</span>
        </div>
      )
    case 'gpay':
      return (
        <div className="flex flex-col items-center gap-1">
          <img src="/icons/gpay.svg" alt="Google Pay" className="w-8 h-6 object-contain" />
          <span className="font-brand font-semibold text-[13px] text-neutral-900">Google Pay</span>
          <span className="font-brand text-[11px] text-neutral-700 text-center">Pago online</span>
        </div>
      )
    case 'applepay':
      return (
        <div className="flex flex-col items-center gap-1">
          <img src="/icons/applepay.svg" alt="Apple Pay" className="w-8 h-6 object-contain" />
          <span className="font-brand font-semibold text-[13px] text-neutral-900">Apple Pay</span>
          <span className="font-brand text-[11px] text-neutral-700 text-center">Pago online</span>
        </div>
      )
    case 'dinheiro':
      return (
        <div className="flex flex-col items-center gap-1">
          <DollarSign size={22} className="text-neutral-700" />
          <span className="font-brand font-semibold text-[13px] text-neutral-900">Dinheiro</span>
          {sub && <span className="font-brand text-[11px] text-neutral-700 text-center">{sub}</span>}
        </div>
      )
    case 'cartao':
      return (
        <div className="flex flex-col items-center gap-1">
          <CreditCard size={22} className="text-neutral-700" />
          <span className="font-brand font-semibold text-[13px] text-neutral-900">Cartão</span>
          {sub && <span className="font-brand text-[11px] text-neutral-700 text-center">{sub}</span>}
        </div>
      )
    default:
      return (
        <div className="flex flex-col items-center gap-1">
          <CreditCard size={22} className="text-neutral-700" />
          <span className="font-brand font-semibold text-[13px] text-neutral-900">Pagamento</span>
        </div>
      )
  }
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
            {(item.options || []).map((opt, j) => typeof opt === 'string' ? (
              <p key={j} className="font-brand text-[12px] text-neutral-700">{opt}</p>
            ) : null)}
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

function DetailsSection({ order, collapsible, label = 'Detalhes do produto', deliveryAddress }) {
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

      <div className="h-px bg-neutral-100" />

      {open && (
        <div className="px-4 pb-4 flex flex-col gap-4">
          {/* endereço + pagamento */}
          <div className="grid grid-cols-2 divide-x divide-neutral-100 pt-4">
            <div className="flex flex-col items-center text-center gap-1 pr-4">
              {order.deliveryKind === 'pickup' ? (
                <>
                  <Store size={22} className="text-neutral-700" />
                  <span className="font-brand font-semibold text-[13px] text-neutral-900">Buscar o pedido</span>
                  <a href="#" className="font-brand text-[11px] text-primary underline">Ver endereço no mapa</a>
                </>
              ) : order.deliveryKind === 'local' ? (
                <>
                  <Utensils size={22} className="text-neutral-700" />
                  <span className="font-brand font-semibold text-[13px] text-neutral-900">Consumir no local</span>
                  <a href="#" className="font-brand text-[11px] text-primary underline">Ver endereço no mapa</a>
                </>
              ) : (
                <>
                  <MapPin size={22} className="text-neutral-700" />
                  <span className="font-brand font-semibold text-[13px] text-neutral-900">Endereço de entrega</span>
                  <span className="font-brand text-[11px] text-neutral-700">{deliveryAddress || order.address}</span>
                </>
              )}
            </div>
            <div className="pl-4 flex flex-col items-center text-center">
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
    <div className="bg-white rounded-xl overflow-hidden flex flex-col">
      <div className="px-4 py-4">
        <p className="font-brand font-semibold text-[14px] text-neutral-900">Status do pedido</p>
      </div>
      <div className="h-px bg-neutral-100" />
      <div className="px-4 py-4 flex flex-col gap-4">
      <span className="inline-flex items-center gap-1.5 self-start bg-primary-light text-primary rounded-full px-3 py-1.5">
        <Clock size={12} className="shrink-0" />
        <span className="font-brand font-medium text-[12px]">Entrega prevista entre {order.deliveryWindow}</span>
      </span>
      <Timeline events={order.timeline} />
      {showWhatsApp && (
        <button className="w-full flex items-center justify-center gap-2 py-[15px] rounded-lg bg-success text-white font-brand font-bold text-[14px] active:scale-[0.99] transition-transform">
          <WhatsAppIcon className="w-5 h-5" />
          Continuar no WhatsApp
        </button>
      )}
      </div>
    </div>
  )
}

// ─── bloco pix pendente ──────────────────────────────────────────────────────

function PixPendingBlock({ order }) {
  const seconds = useCountdown(300)
  const [copied, setCopied] = useState(false)
  const copy = () => {
    navigator.clipboard?.writeText(order.pixCode).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 2200)
  }

  return (
    <div className="bg-white rounded-xl overflow-hidden flex flex-col">
      <div className="flex items-center gap-2 px-4 py-4">
        <img src="/icons/pix.svg" alt="Pix" className="w-6 h-6" />
        <span className="font-brand font-semibold text-[14px] text-neutral-900">Finalize o pagamento</span>
      </div>

      <div className="h-px bg-neutral-100" />

      <div className="px-4 py-5 flex flex-col gap-4">
        <div className="flex flex-col items-center gap-2">
          <p className="font-brand text-[13px] text-neutral-700">Pague em até</p>
          <CircularTimer seconds={seconds} />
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

        <button className="w-full flex items-center justify-center py-3.5 rounded-lg border-2 border-pix font-brand font-bold text-[14px] text-pix active:scale-[0.99] transition-transform">
          Já paguei
        </button>

        <button className="flex items-center justify-center gap-2 mx-auto active:opacity-70 transition-opacity">
          <svg width="20" height="20" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M25.4001 6.54706C24.1775 5.31253 22.7215 4.33368 21.1168 3.66754C19.5121 3.0014 17.7909 2.6613 16.0534 2.66706C8.7734 2.66706 2.84006 8.60039 2.84006 15.8804C2.84006 18.2137 3.4534 20.4804 4.60006 22.4804L2.7334 29.3337L9.7334 27.4937C11.6668 28.5471 13.8401 29.1071 16.0534 29.1071C23.3334 29.1071 29.2668 23.1737 29.2668 15.8937C29.2668 12.3604 27.8934 9.04039 25.4001 6.54706ZM16.0534 26.8671C14.0801 26.8671 12.1468 26.3337 10.4534 25.3337L10.0534 25.0937L5.8934 26.1871L7.00006 22.1337L6.7334 21.7204C5.63679 19.9698 5.05463 17.9461 5.0534 15.8804C5.0534 9.82706 9.98673 4.89372 16.0401 4.89372C18.9734 4.89372 21.7334 6.04039 23.8001 8.12039C24.8236 9.13888 25.6347 10.3505 26.1863 11.6848C26.7379 13.0192 27.019 14.4498 27.0134 15.8937C27.0401 21.9471 22.1068 26.8671 16.0534 26.8671ZM22.0801 18.6537C21.7468 18.4937 20.1201 17.6937 19.8268 17.5737C19.5201 17.4671 19.3068 17.4137 19.0801 17.7337C18.8534 18.0671 18.2268 18.8137 18.0401 19.0271C17.8534 19.2537 17.6534 19.2804 17.3201 19.1071C16.9868 18.9471 15.9201 18.5871 14.6668 17.4671C13.6801 16.5871 13.0268 15.5071 12.8268 15.1737C12.6401 14.8404 12.8001 14.6671 12.9734 14.4937C13.1201 14.3471 13.3068 14.1071 13.4668 13.9204C13.6268 13.7337 13.6934 13.5871 13.8001 13.3737C13.9068 13.1471 13.8534 12.9604 13.7734 12.8004C13.6934 12.6404 13.0268 11.0137 12.7601 10.3471C12.4934 9.70706 12.2134 9.78706 12.0134 9.77372H11.3734C11.1468 9.77372 10.8001 9.85372 10.4934 10.1871C10.2001 10.5204 9.34673 11.3204 9.34673 12.9471C9.34673 14.5737 10.5334 16.1471 10.6934 16.3604C10.8534 16.5871 13.0268 19.9204 16.3334 21.3471C17.1201 21.6937 17.7334 21.8937 18.2134 22.0404C19.0001 22.2937 19.7201 22.2537 20.2934 22.1737C20.9334 22.0804 22.2534 21.3737 22.5201 20.6004C22.8001 19.8271 22.8001 19.1737 22.7068 19.0271C22.6134 18.8804 22.4134 18.8137 22.0801 18.6537Z" fill="#37B4AA"/>
          </svg>
          <span className="font-brand font-bold text-[14px] text-pix">Continuar com WhatsApp</span>
        </button>
      </div>
    </div>
  )
}

// ─── bloco nupay pendente ────────────────────────────────────────────────────

function NuPayPendingBlock({ order }) {
  const seconds = useCountdown(300)

  return (
    <div className="bg-white rounded-xl px-4 py-5 flex flex-col gap-4">
      <div className="flex items-center gap-2">
        <img src="/icons/nubank.svg" alt="NuPay" className="w-6 h-6 rounded-md" />
        <span className="font-brand font-semibold text-[14px] text-neutral-900">Finalize o pagamento</span>
      </div>

      <div className="flex flex-col items-center gap-2 py-3">
        <p className="font-brand text-[13px] text-neutral-700">Pague em até</p>
        <p className="font-brand font-bold text-[44px] leading-none" style={{ color: '#820AD1' }}>
          {String(Math.floor(seconds / 60)).padStart(1, '0')}:{String(seconds % 60).padStart(2, '0')}
        </p>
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
  const { delivery, orders } = useOrder()
  const order = orders.find(o => o.id === id)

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
        {isNuPayPending && <NuPayPendingBlock order={order} />}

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
          deliveryAddress={delivery?.address}
        />

        {/* avaliação (só pedidos pagos) */}
        {isPaid && <RatingSection />}
      </div>

      <BottomNav />
    </div>
  )
}
