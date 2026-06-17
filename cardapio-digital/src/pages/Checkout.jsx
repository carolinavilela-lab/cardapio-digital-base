import { Fragment, useState, useEffect, useRef, useLayoutEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ChevronLeft, ChevronDown, ChevronUp, Home, Store, UtensilsCrossed,
  User, DollarSign, HelpCircle, CheckCircle2, Zap, ShoppingBag, Shield,
} from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useOrder } from '../context/OrderContext'
import {
  deliveryOptions, savedAddresses, onlinePayments, onDeliveryPayments, cardBrands,
  CONVENIENCE_FEE, CASHBACK_BALANCE, formatBRL,
} from '../data/menu'

const PIX_OPT = onlinePayments.find((p) => p.id === 'pix')
import { Timeline } from '../components/checkout/Timeline'
import { BottomSheet } from '../components/molecules/BottomSheet'

const ICONS = { home: Home, store: Store, utensils: UtensilsCrossed }
const STICKY_H = 96 // header + timeline

const formatPhone = (d = '') => {
  d = d.replace(/\D/g, '')
  if (d.length < 11) return d
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`
}

/* ---------- peças ---------- */

function Trocar({ onClick }) {
  return (
    <button onClick={onClick} className="shrink-0 border-2 border-primary text-primary rounded-lg px-4 py-2 font-brand font-bold text-[13px] active:scale-95 transition-transform">
      Trocar
    </button>
  )
}

function Radio({ selected }) {
  return (
    <span className={`w-6 h-6 rounded-full border flex items-center justify-center shrink-0 transition-colors ${selected ? 'border-primary' : 'border-neutral-700'}`}>
      {selected && <span className="w-3 h-3 rounded-full bg-primary" />}
    </span>
  )
}

function Box({ children, className = '', boxRef, shake }) {
  return (
    <div ref={boxRef} className={`bg-white rounded-[24px] mx-2 ${shake ? 'animate-shake' : ''} ${className}`}>
      {children}
    </div>
  )
}

function BoxTitle({ children }) {
  return <h3 className="px-4 pt-4 pb-3 font-brand font-bold text-[14px] text-neutral-900">{children}</h3>
}

function Divider() {
  return <div className="h-px bg-neutral-100" />
}

function DeliveryRow({ opt, onSelect, onDelete }) {
  const Icon = ICONS[opt.icon] || Home
  return (
    <button onClick={onSelect} className="w-full flex items-center gap-2 px-4 py-3 text-left">
      <Icon size={16} className="text-primary shrink-0" />
      <div className="flex-1 min-w-0">
        <p className="font-brand font-semibold text-[12px] leading-tight text-neutral-900">{opt.title}</p>
        {opt.subtitle && (
          <p className={`font-brand text-[11px] leading-tight mt-0.5 ${opt.subtitleGreen ? 'text-success font-bold' : 'text-neutral-700 font-medium'}`}>
            {opt.subtitle}
          </p>
        )}
        {opt.kind === 'address' && onDelete && (
          <span
            role="button"
            tabIndex={0}
            onClick={(e) => { e.stopPropagation(); onDelete() }}
            className="inline-block font-brand text-[11px] text-neutral-700 underline mt-1 cursor-pointer"
          >
            Excluir
          </span>
        )}
      </div>
      <Radio selected={false} />
    </button>
  )
}

function PagueAgoraBand() {
  return (
    <div className="flex items-center justify-between bg-neutral-100 px-4 py-3">
      <div>
        <p className="font-brand font-bold text-[14px] leading-tight text-neutral-900">Pague agora</p>
        <p className="font-brand text-[12px] leading-tight text-neutral-700 mt-0.5">Pague online para agilizar a entrega</p>
      </div>
      <span className="shrink-0 bg-success text-white font-brand font-bold text-[12px] leading-none px-3 py-2 rounded-lg">Mais rápido</span>
    </div>
  )
}

function PaymentRow({ opt, onSelect, tall }) {
  return (
    <button onClick={onSelect} className={`w-full flex items-center gap-3 px-4 text-left ${tall ? 'h-[100px]' : 'py-4'}`}>
      {opt.icon && <img src={opt.icon} alt="" className="w-8 h-8 rounded object-contain shrink-0" />}
      <div className="flex-1 min-w-0">
        <p className="font-brand font-semibold text-[14px] leading-tight text-neutral-900">{opt.name}</p>
        {opt.desc && <p className="font-brand text-[12px] leading-tight text-neutral-700 mt-0.5">{opt.desc}</p>}
        {opt.fast && (
          <span className="inline-flex items-center gap-1.5 mt-2 bg-pix-light rounded-lg px-2.5 py-1.5 font-brand font-medium text-[12px] leading-none text-neutral-900">
            <Zap size={13} className="fill-pix text-pix" /> Entrega mais rápida
          </span>
        )}
      </div>
      <Radio selected={false} />
    </button>
  )
}

function Row({ label, value, valueClass = 'text-neutral-700' }) {
  return (
    <div className="flex items-center justify-between">
      <span className="font-brand text-[13px] text-neutral-700">{label}</span>
      <span className={`font-brand text-[13px] ${valueClass}`}>{value}</span>
    </div>
  )
}

/* ---------- página ---------- */

export function Checkout() {
  const navigate = useNavigate()
  const { total: subtotal, items: cartItems } = useCart()
  const { customer, newAddress, setNewAddress, setOrderTotal, setCashbackEarned, setDelivery, placeOrder } = useOrder()

  const [removedIds, setRemovedIds] = useState([])
  const [confirmDelete, setConfirmDelete] = useState(null)

  const addressOption = newAddress
    ? { id: 'novo', icon: 'home', title: newAddress.label, subtitle: newAddress.full, time: '30 - 45 min', fee: 5.0, kind: 'address' }
    : null
  const savedList = (addressOption ? [addressOption, ...savedAddresses] : savedAddresses).filter(
    (a) => !removedIds.includes(a.id)
  )

  const handleDeleteAddress = () => {
    const opt = confirmDelete
    if (!opt) return
    if (opt.id === 'novo') setNewAddress(null)
    else setRemovedIds((ids) => [...ids, opt.id])
    if (where && where.id === opt.id) setWhere(null)
    setConfirmDelete(null)
    setToast('Endereço excluído')
  }

  const [where, setWhere] = useState(addressOption || null)
  const [payment, setPayment] = useState(null)
  const [payDeliveryOpen, setPayDeliveryOpen] = useState(false)
  const [useCashback, setUseCashback] = useState(true)
  const [obsOpen, setObsOpen] = useState(false)
  const [toast, setToast] = useState(null)
  const [shakeBox, setShakeBox] = useState(null)
  const [motivosOpen, setMotivosOpen] = useState(false)
  const [pendingMethod, setPendingMethod] = useState(null) // 'dinheiro' | 'cartao'
  const [dinheiroOpen, setDinheiroOpen] = useState(false)
  const [cartaoOpen, setCartaoOpen] = useState(false)
  const [troco, setTroco] = useState('')

  const ondeRef = useRef(null)
  const pagRef = useRef(null)
  const doneRef = useRef(null)
  const bottomRef = useRef(null)
  const [bottomH, setBottomH] = useState(180)

  const done = where && payment
  const deliveryFee = where ? where.fee : 0
  const conv = payment?.online ? CONVENIENCE_FEE : 0
  const cashbackEarn = subtotal * 0.1
  const cashbackDiscount = useCashback ? Math.min(CASHBACK_BALANCE, subtotal + deliveryFee + conv) : 0
  const totalFinal = subtotal + deliveryFee + conv - cashbackDiscount

  useEffect(() => {
    if (!toast) return
    const id = setTimeout(() => setToast(null), 2600)
    return () => clearTimeout(id)
  }, [toast])

  // Mede a altura do rodapé fixo (totalizador + CTA) p/ o padding do conteúdo
  useLayoutEffect(() => {
    if (bottomRef.current) setBottomH(bottomRef.current.offsetHeight)
  }, [where, payment, useCashback])

  const scrollToBox = (ref) => {
    if (!ref.current) return
    const y = ref.current.getBoundingClientRect().top + window.scrollY - STICKY_H
    window.scrollTo({ top: y, behavior: 'smooth' })
  }

  const onChooseDelivery = (opt) => {
    if (opt.id === 'cadastrar') {
      navigate('/endereco/bairro')
      return
    }
    selectWhere(opt)
  }
  const selectWhere = (opt) => {
    setWhere(opt)
    setToast('Local de entrega selecionado')
    setTimeout(() => scrollToBox(pagRef), 90)
  }
  const selectPayment = (opt) => {
    setPayment(opt)
    setPayDeliveryOpen(false)
    setUseCashback(true)
    setToast('Forma de pagamento selecionada')
    // encaixa o totalizador para cima (mostra resumo + CTA)
    setTimeout(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' }), 90)
  }
  // Fluxo "Pagar na entrega"
  const onChooseOnDelivery = (method) => {
    setPendingMethod(method)
    setMotivosOpen(true)
  }
  const motivosPagarAgora = () => {
    setMotivosOpen(false)
    setPayDeliveryOpen(false)
    setTimeout(() => scrollToBox(pagRef), 90)
  }
  const motivosOk = () => {
    setMotivosOpen(false)
    setTroco('')
    if (pendingMethod === 'dinheiro') setDinheiroOpen(true)
    else setCartaoOpen(true)
  }
  const selectDinheiro = (trocoTxt) => {
    setDinheiroOpen(false)
    selectPayment({ id: 'dinheiro', name: 'Dinheiro', subtitle: trocoTxt, online: false })
  }
  const selectCartao = (brand) => {
    setCartaoOpen(false)
    selectPayment({ id: 'cartao', name: 'Cartão', subtitle: brand, online: false })
  }
  const selectPixFromSheet = () => {
    setDinheiroOpen(false)
    setCartaoOpen(false)
    selectPayment(PIX_OPT)
  }

  const toggleCashback = () => {
    setUseCashback((v) => {
      setToast(!v ? 'Cashback aplicado' : 'Cashback removido')
      return !v
    })
  }

  const handleMainButton = () => {
    if (done) {
      setOrderTotal(totalFinal)
      setCashbackEarned(cashbackEarn)
      const addr = where ? `${where.title}${where.subtitle ? ' — ' + where.subtitle : ''}` : ''
      setDelivery({ type: 'delivery', address: addr })
      placeOrder({
        paymentMethod: payment.id,
        paymentSubtitle: payment.subtitle || '',
        deliveryKind: where?.kind || 'address',
        address: addr,
        items: cartItems,
        subtotal,
        deliveryFee,
        convenienceFee: conv,
        total: totalFinal,
      })
      const routes = {
        pix: '/pagamento/pix',
        nupay: '/pagamento/nupay',
        gpay: '/pagamento/gpay',
        applepay: '/pagamento/applepay',
      }
      navigate(routes[payment.id] || '/pedido-realizado')
      return
    }
    const ref = !where ? ondeRef : pagRef
    const which = !where ? 'onde' : 'pagamento'
    scrollToBox(ref)
    setShakeBox(which)
    setTimeout(() => setShakeBox(null), 600)
    setToast(!where ? 'Escolha onde quer receber para continuar' : 'Escolha como deseja pagar para continuar')
  }

  const buttonLabel = !where ? 'Escolha onde receber' : !payment ? 'Escolha como pagar' : 'Ir para pagamento'

  return (
    <div className="max-w-[440px] mx-auto bg-neutral-100 min-h-screen relative">
      {/* Header + Timeline fixos */}
      <div className="sticky top-0 z-30">
        <header className="flex items-center justify-between px-4 py-2 bg-white border-b border-neutral-100">
          <div className="flex items-center gap-2 py-1">
            <button onClick={() => navigate('/carrinho')} aria-label="Voltar" className="text-neutral-900 active:scale-90 transition-transform">
              <ChevronLeft size={20} />
            </button>
            <span className="font-brand font-medium text-[14px] leading-none text-neutral-900">Finalizar pedido</span>
          </div>
          <span className="bg-success text-white font-brand font-medium text-[12px] leading-none px-1.5 py-1 rounded">Ambiente seguro</span>
        </header>
        <Timeline where={where} payment={payment} />
      </div>

      {/* Boxes */}
      <div className="flex flex-col gap-3 py-3" style={{ paddingBottom: bottomH + 24 }}>
        {/* Quem */}
        <Box className="px-4 py-4">
          <div className="flex items-center gap-3">
            <User size={18} className="text-neutral-700 shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="font-brand font-semibold text-[13px] leading-tight text-neutral-900 truncate">{customer?.name || 'Cliente'}</p>
              <p className="font-brand text-[12px] leading-tight text-neutral-700">{formatPhone(customer?.phone)}</p>
            </div>
            <Trocar onClick={() => navigate('/identificacao')} />
          </div>
        </Box>

        {/* Onde */}
        {!where ? (
          <Box className="pb-2" boxRef={ondeRef} shake={shakeBox === 'onde'}>
            <BoxTitle>Escolha onde receber</BoxTitle>
            <Divider />
            {deliveryOptions.map((opt, i) => (
              <Fragment key={opt.id}>
                {i > 0 && <Divider />}
                <DeliveryRow opt={opt} onSelect={() => onChooseDelivery(opt)} />
              </Fragment>
            ))}
            <div className="bg-neutral-100 px-4 py-2">
              <p className="font-brand font-medium text-[12px] text-neutral-700">Meus endereços</p>
            </div>
            {savedList.map((opt) => (
              <DeliveryRow key={opt.id} opt={opt} onSelect={() => selectWhere(opt)} onDelete={() => setConfirmDelete(opt)} />
            ))}
          </Box>
        ) : (
          <Box className="pb-4">
            <p className="px-4 pt-4 pb-3 font-brand text-[11px] text-neutral-700">Onde receber</p>
            <Divider />
            <div className="flex items-center gap-3 px-4 pt-4">
              {(() => {
                const Icon = ICONS[where.icon] || Home
                return <Icon size={18} className="shrink-0 text-neutral-700" />
              })()}
              <div className="flex-1 min-w-0">
                <p className="font-brand font-semibold text-[13px] leading-tight text-neutral-900">{where.title}</p>
                {where.subtitle && (
                  <p className={`font-brand text-[12px] leading-tight mt-0.5 ${where.subtitleGreen ? 'text-success font-bold' : 'text-neutral-700'}`}>
                    {where.subtitle}
                  </p>
                )}
                {where.time && <p className="font-brand text-[12px] leading-tight text-neutral-700 mt-0.5">{where.time}</p>}
              </div>
              <Trocar onClick={() => { setWhere(null); setPayment(null); setPayDeliveryOpen(false) }} />
            </div>
          </Box>
        )}

        {/* Pagamento */}
        {!where ? (
          <Box className="px-4 py-4 opacity-50">
            <p className="font-brand font-bold text-[14px] text-neutral-900">Pagamento</p>
          </Box>
        ) : !payment ? (
          <Box className="pb-2" boxRef={pagRef} shake={shakeBox === 'pagamento'}>
            <BoxTitle>Escolha como pagar</BoxTitle>
            <Divider />
            <PagueAgoraBand />
            {onlinePayments.map((opt, i) => (
              <Fragment key={opt.id}>
                {i > 0 && <Divider />}
                <PaymentRow opt={opt} tall onSelect={() => selectPayment(opt)} />
              </Fragment>
            ))}
            <Divider />
            <button onClick={() => setPayDeliveryOpen((o) => !o)} className="w-full flex items-center justify-between px-4 py-3">
              <span className="font-brand font-medium text-[13px] text-neutral-900">Pagar na entrega</span>
              {payDeliveryOpen ? <ChevronUp size={18} className="text-neutral-700" /> : <ChevronDown size={18} className="text-neutral-700" />}
            </button>
            {payDeliveryOpen && onDeliveryPayments.map((opt) => (
              <Fragment key={opt.id}>
                <Divider />
                <PaymentRow opt={opt} onSelect={() => onChooseOnDelivery(opt.id)} />
              </Fragment>
            ))}
          </Box>
        ) : (
          <Box className="pb-4" boxRef={doneRef}>
            <p className="px-4 pt-4 pb-3 font-brand text-[11px] text-neutral-700">Pagamento</p>
            <Divider />
            <div className="flex items-center gap-3 px-4 pt-4">
              {payment.online && payment.icon && (
                <img src={payment.icon} alt="" className="w-8 h-8 rounded object-contain shrink-0" />
              )}
              <div className="flex-1 min-w-0">
                <p className="font-brand font-semibold text-[13px] leading-tight text-neutral-900">{payment.name}</p>
                <p className="font-brand text-[12px] leading-tight text-neutral-700">{payment.online ? 'Pague agora' : payment.subtitle}</p>
                {payment.fast && (
                  <span className="inline-flex items-center gap-1.5 mt-1 bg-pix-light rounded-lg px-2.5 py-1.5 font-brand font-medium text-[12px] leading-none text-neutral-900">
                    <Zap size={13} className="fill-pix text-pix" /> Entrega mais rápida
                  </span>
                )}
              </div>
              <Trocar onClick={() => { setPayment(null); setPayDeliveryOpen(false) }} />
            </div>
          </Box>
        )}

        {/* Extras quando tudo escolhido */}
        {done && (
          <>
            <Box className="px-4 py-4">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-cashback-light flex items-center justify-center shrink-0">
                  <DollarSign size={16} className="text-cashback" />
                </span>
                <div className="flex-1 min-w-0">
                  <p className="font-brand font-semibold text-[13px] leading-tight text-neutral-900">Usar cashback</p>
                  <p className="font-brand text-[12px] leading-tight text-neutral-700">Você tem R$ {formatBRL(CASHBACK_BALANCE)} de saldo</p>
                </div>
                <button onClick={toggleCashback} aria-label="Usar cashback" className={`w-11 h-6 rounded-full p-0.5 shrink-0 transition-colors ${useCashback ? 'bg-cashback' : 'bg-neutral-300'}`}>
                  <span className={`block w-5 h-5 rounded-full bg-white transition-transform ${useCashback ? 'translate-x-5' : ''}`} />
                </button>
              </div>
            </Box>

            <Box className="px-4 py-4">
              <button onClick={() => setObsOpen((o) => !o)} className="w-full flex items-center justify-between">
                <span className="font-brand font-semibold text-[14px] text-neutral-900">Observação</span>
                <ChevronDown size={18} className={`text-neutral-700 transition-transform ${obsOpen ? 'rotate-180' : ''}`} />
              </button>
              {obsOpen && (
                <textarea rows={2} placeholder="Ex.: Tocar a campainha" className="w-full mt-3 resize-none rounded-lg border border-neutral-100 p-3 font-brand text-[14px] text-neutral-900 placeholder:text-neutral-700 outline-none focus:border-neutral-300 transition-colors" />
              )}
            </Box>
          </>
        )}
      </div>

      {/* Totalizador + privacidade + CTA — sempre fixos no rodapé */}
      <div ref={bottomRef} className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[440px] z-30">
        <div className="bg-white px-6 py-3 flex flex-col gap-1 border-t border-neutral-300">
          <Totals
            subtotal={subtotal} where={where} deliveryFee={deliveryFee} conv={conv}
            useCashback={useCashback} cashbackDiscount={cashbackDiscount} cashbackEarn={cashbackEarn}
            total={done ? totalFinal : subtotal + deliveryFee} compact={!done}
          />
        </div>

        {payment && (
          <p className="bg-white text-center font-brand text-[12px] leading-snug text-neutral-700 px-6 pb-2">
            Concordei com a <span className="text-primary font-medium">Política de Privacidade</span> da Anota AI.
          </p>
        )}

        <div className="bg-white px-4 pb-4 pt-1">
          <button
            onClick={handleMainButton}
            className={`w-full flex items-center justify-center p-4 rounded-lg font-brand font-extrabold text-[14px] transition-colors ${done ? 'bg-primary text-white active:scale-[0.99]' : 'bg-neutral-100 text-neutral-700'}`}
          >
            {buttonLabel}
          </button>
        </div>
      </div>

      {/* Bottom sheet de confirmação de exclusão */}
      <BottomSheet isOpen={!!confirmDelete} onClose={() => setConfirmDelete(null)} title="Excluir endereço">
        <div className="px-5 py-4">
          <p className="font-brand text-[14px] leading-relaxed text-neutral-700">
            Tem certeza que deseja excluir <b className="font-semibold text-neutral-900">{confirmDelete?.title}</b>
            {confirmDelete?.subtitle ? <> ({confirmDelete.subtitle})</> : null}? Essa ação não pode ser desfeita.
          </p>
          <div className="flex flex-col gap-2 mt-5">
            <button onClick={handleDeleteAddress} className="w-full h-12 rounded-lg bg-primary text-white font-brand font-extrabold text-[14px] active:scale-[0.99] transition-transform">
              Excluir endereço
            </button>
            <button onClick={() => setConfirmDelete(null)} className="w-full h-12 rounded-lg text-neutral-700 font-brand font-extrabold text-[14px] active:scale-[0.99] transition-transform">
              Cancelar
            </button>
          </div>
        </div>
      </BottomSheet>

      {/* Sheet: Motivos para pagar agora */}
      <BottomSheet isOpen={motivosOpen} onClose={() => setMotivosOpen(false)}>
        <div className="px-4 pt-2">
          <img src="/img/motivos-pagar.png" alt="" className="w-full h-44 object-contain" />
        </div>
        <div className="px-5 pt-4">
          <p className="font-brand font-bold text-[16px] text-neutral-900">Motivos para pagar agora</p>
          <div className="flex flex-col gap-3 mt-4">
            {[
              [ShoppingBag, 'Rapidez no momento da entrega'],
              [Zap, 'Agilidade com seu atendimento'],
              [Shield, 'Mais segurança e proteção na transação'],
            ].map(([Ic, txt]) => (
              <div key={txt} className="flex items-center gap-3">
                <Ic size={18} className="text-primary shrink-0" />
                <span className="font-brand text-[14px] text-neutral-900">{txt}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="px-5 pt-5 pb-2 flex flex-col gap-2">
          <button onClick={motivosPagarAgora} className="w-full h-12 rounded-lg bg-primary text-white font-brand font-extrabold text-[14px] active:scale-[0.99] transition-transform">
            Pagar agora
          </button>
          <button onClick={motivosOk} className="w-full h-12 rounded-lg text-primary font-brand font-extrabold text-[14px] active:scale-[0.99] transition-transform">
            Ok, entendi
          </button>
        </div>
      </BottomSheet>

      {/* Sheet: Dinheiro (troco) */}
      <DinheiroSheet
        open={dinheiroOpen}
        onClose={() => setDinheiroOpen(false)}
        total={totalFinal}
        onSemTroco={() => selectDinheiro('Sem troco')}
        onConfirm={(txt) => selectDinheiro(txt)}
        onPix={selectPixFromSheet}
      />

      {/* Sheet: Cartão (bandeira) */}
      <BottomSheet isOpen={cartaoOpen} onClose={() => setCartaoOpen(false)} title="Selecione a bandeira do cartão">
        <button onClick={selectPixFromSheet} className="w-full flex items-center gap-3 px-4 py-3 bg-pix-light text-left">
          <img src="/icons/pix.svg" alt="" className="w-7 h-7 shrink-0" />
          <span className="flex-1 font-brand font-semibold text-[14px] text-neutral-900">Pague com Pix</span>
          <span className="bg-pix text-white font-brand font-semibold text-[12px] leading-none px-2 py-1 rounded">Online</span>
          <Radio selected={false} />
        </button>
        {cardBrands.map((brand) => (
          <button key={brand} onClick={() => selectCartao(brand)} className="w-full flex items-center justify-between px-4 py-3 border-t border-neutral-100 text-left">
            <span className="font-brand font-semibold text-[14px] text-neutral-900">{brand}</span>
            <Radio selected={false} />
          </button>
        ))}
      </BottomSheet>

      {/* Toast */}
      {toast && (
        <div className="fixed left-1/2 -translate-x-1/2 z-50 w-[calc(100%-32px)] max-w-[408px] animate-toast-in" style={{ bottom: bottomH + 12 }}>
          <div className="flex items-center gap-2 bg-success text-white rounded-xl px-4 py-3 shadow-lg">
            <CheckCircle2 size={18} className="shrink-0" />
            <span className="font-brand font-medium text-[13px] leading-snug">{toast}</span>
          </div>
        </div>
      )}
    </div>
  )
}

function Totals({ subtotal, where, deliveryFee, conv, useCashback, cashbackDiscount, cashbackEarn, total, compact }) {
  return (
    <>
      <Row label="Subtotal" value={`R$ ${formatBRL(subtotal)}`} />
      {where && (
        <Row
          label="Entrega"
          value={deliveryFee > 0 ? `R$ ${formatBRL(deliveryFee)}` : 'Grátis'}
          valueClass={deliveryFee > 0 ? 'text-neutral-700' : 'text-success font-bold'}
        />
      )}
      {conv > 0 && (
        <Row
          label={<span className="inline-flex items-center gap-1">Taxa de conveniência <HelpCircle size={14} className="text-neutral-700" /></span>}
          value={`R$ ${formatBRL(conv)}`}
        />
      )}
      {!compact && useCashback && cashbackDiscount > 0 && (
        <Row label="Desconto cashback" value={`- R$ ${formatBRL(cashbackDiscount)}`} valueClass="text-success" />
      )}
      <div className="flex items-center justify-between pt-1">
        <span className="font-brand font-bold text-[16px] text-neutral-900">Total</span>
        <span className="font-brand font-bold text-[16px] text-neutral-900">R$ {formatBRL(total)}</span>
      </div>
      {!compact && !useCashback && (
        <div className="flex items-center gap-1.5 pt-0.5">
          <span className="w-4 h-4 rounded-full bg-cashback flex items-center justify-center shrink-0">
            <DollarSign size={10} className="text-white" />
          </span>
          <span className="font-brand text-[12px] text-neutral-700">Você vai receber de cashback</span>
          <span className="ml-auto font-brand font-bold text-[13px] text-cashback">R$ {formatBRL(cashbackEarn)}</span>
        </div>
      )}
    </>
  )
}

function DinheiroSheet({ open, onClose, total, onSemTroco, onConfirm, onPix }) {
  const [troco, setTroco] = useState('')
  useEffect(() => { if (open) setTroco('') }, [open])

  const trocoNum = parseInt(troco || '0', 10) / 100
  const trocoDisplay = troco ? `R$ ${formatBRL(trocoNum)}` : ''
  const canConfirm = trocoNum > 0

  return (
    <BottomSheet isOpen={open} onClose={onClose}>
      <div className="px-5 pt-2 pb-2">
        <p className="font-brand font-bold text-[16px] text-neutral-900">Precisa de troco?</p>
        <p className="font-brand text-[13px] text-neutral-700 mt-1">Seu pedido fechou em R$ {formatBRL(total)}</p>

        <label className="block font-brand text-[13px] text-neutral-900 mt-4 mb-2">Troco para (opcional)</label>
        <input
          value={trocoDisplay}
          onChange={(e) => setTroco(e.target.value.replace(/\D/g, ''))}
          inputMode="numeric"
          placeholder="R$ 0,00"
          className="w-full h-14 px-4 rounded-lg border border-neutral-300 font-brand text-[16px] text-neutral-900 placeholder:text-neutral-700 outline-none focus:border-primary transition-colors"
        />

        <div className="flex flex-col gap-2 mt-4">
          <button onClick={onSemTroco} className="w-full h-12 rounded-lg border-2 border-primary text-primary font-brand font-extrabold text-[14px] active:scale-[0.99] transition-transform">
            Não preciso de troco
          </button>
          <button
            onClick={() => canConfirm && onConfirm(`Troco para ${trocoDisplay}`)}
            disabled={!canConfirm}
            className={`w-full h-12 rounded-lg font-brand font-extrabold text-[14px] transition-colors ${canConfirm ? 'bg-primary text-white active:scale-[0.99]' : 'bg-neutral-100 text-neutral-700'}`}
          >
            Confirmar
          </button>
        </div>

        <div className="mt-4 rounded-xl bg-pix-light p-3">
          <div className="flex items-center gap-2 mb-2">
            <img src="/icons/pix.svg" alt="" className="w-6 h-6" />
            <span className="font-brand font-semibold text-[13px] text-neutral-900">Pague online e agilize sua entrega</span>
          </div>
          <button onClick={onPix} className="w-full h-11 rounded-lg border-2 border-pix text-pix font-brand font-extrabold text-[14px] active:scale-[0.99] transition-transform">
            Pagar com Pix
          </button>
        </div>
      </div>
    </BottomSheet>
  )
}
