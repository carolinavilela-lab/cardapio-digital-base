import { Fragment, useState, useEffect, useRef, useLayoutEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ChevronLeft, ChevronDown, ChevronUp,
  User, DollarSign, CheckCircle2, Zap,
} from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useOrder } from '../context/OrderContext'
import {
  deliveryOptions, savedAddresses, onlinePayments, onDeliveryPayments, cardBrands,
  CASHBACK_BALANCE,
} from '../data/checkout'
import { formatBRL } from '../utils/currency'
import { useCheckoutTotals } from '../hooks/useCheckoutTotals'
import { trackEvent, EVENTS } from '../lib/amplitude'
import { Timeline } from '../components/checkout/Timeline'
import { BottomSheet } from '../components/molecules/BottomSheet'
import {
  ICONS, PIX_OPT,
  Trocar, Radio, Box, BoxTitle, Divider, Row,
  DeliveryRow, PagueAgoraBand, PaymentRow,
  Totals, DinheiroSheet, MotivosPagarAgora,
} from '../components/checkout/CheckoutPieces'

const STICKY_H = 96

const formatPhone = (d = '') => {
  d = d.replace(/\D/g, '')
  if (d.length < 11) return d
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`
}

export function Checkout() {
  const navigate = useNavigate()
  const { total: subtotal, items: cartItems } = useCart()
  const { customer, newAddress, setNewAddress, setOrderTotal, setCashbackEarned, setDelivery, placeOrder } = useOrder()

  const [removedIds, setRemovedIds] = useState([])
  const [confirmDelete, setConfirmDelete] = useState(null)

  useEffect(() => {
    trackEvent(EVENTS.ORDER_CHECKOUT, { item_count: cartItems.length, subtotal })
  }, [])

  const addressOption = newAddress
    ? { id: 'novo', icon: 'home', title: newAddress.label, subtitle: newAddress.full, time: '30 - 45 min', fee: 5.0, kind: 'address' }
    : null
  const savedList = (addressOption ? [addressOption, ...savedAddresses] : savedAddresses).filter(
    (a) => !removedIds.includes(a.id)
  )

  const [where, setWhere] = useState(addressOption || null)
  const [payment, setPayment] = useState(null)
  const [payDeliveryOpen, setPayDeliveryOpen] = useState(false)
  const [useCashback, setUseCashback] = useState(true)
  const [obsOpen, setObsOpen] = useState(false)
  const [toast, setToast] = useState(null)
  const [shakeBox, setShakeBox] = useState(null)
  const [motivosOpen, setMotivosOpen] = useState(false)
  const [pendingMethod, setPendingMethod] = useState(null)
  const [dinheiroOpen, setDinheiroOpen] = useState(false)
  const [cartaoOpen, setCartaoOpen] = useState(false)

  const ondeRef = useRef(null)
  const pagRef = useRef(null)
  const doneRef = useRef(null)
  const bottomRef = useRef(null)
  const [bottomH, setBottomH] = useState(180)

  const done = where && payment
  const { deliveryFee, conv, cashbackEarn, cashbackDiscount, totalFinal } = useCheckoutTotals({
    subtotal, where, payment, useCashback,
  })

  useEffect(() => {
    if (!toast) return
    const id = setTimeout(() => setToast(null), 2600)
    return () => clearTimeout(id)
  }, [toast])

  useLayoutEffect(() => {
    if (bottomRef.current) setBottomH(bottomRef.current.offsetHeight)
  }, [where, payment, useCashback])

  const scrollToBox = (ref) => {
    if (!ref.current) return
    const y = ref.current.getBoundingClientRect().top + window.scrollY - STICKY_H
    window.scrollTo({ top: y, behavior: 'smooth' })
  }

  const handleDeleteAddress = () => {
    const opt = confirmDelete
    if (!opt) return
    if (opt.id === 'novo') setNewAddress(null)
    else setRemovedIds((ids) => [...ids, opt.id])
    if (where && where.id === opt.id) setWhere(null)
    setConfirmDelete(null)
    setToast('Endereço excluído')
  }

  const selectWhere = (opt) => {
    setWhere(opt)
    trackEvent(EVENTS.CLICK_DELIVERY_MODE_OPTION, { delivery_type: opt.kind || opt.id, delivery_label: opt.title })
    trackEvent(EVENTS.DELIVERY_MODE_OPTION, { delivery_type: opt.kind || opt.id, delivery_label: opt.title })
    setToast('Local de entrega selecionado')
    setTimeout(() => scrollToBox(pagRef), 90)
  }

  const onChooseDelivery = (opt) => {
    if (opt.id === 'cadastrar') { navigate('/endereco/bairro'); return }
    selectWhere(opt)
  }

  const selectPayment = (opt) => {
    setPayment(opt)
    trackEvent(EVENTS.PAYMENT_METHOD_OPTION, { payment_method: opt.id, payment_name: opt.name, online: opt.online })
    setPayDeliveryOpen(false)
    setUseCashback(true)
    setToast('Forma de pagamento selecionada')
    setTimeout(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' }), 90)
  }

  const onChooseOnDelivery = (method) => { setPendingMethod(method); setMotivosOpen(true) }
  const motivosPagarAgora = () => { setMotivosOpen(false); setPayDeliveryOpen(false); setTimeout(() => scrollToBox(pagRef), 90) }
  const motivosOk = () => { setMotivosOpen(false); if (pendingMethod === 'dinheiro') setDinheiroOpen(true); else setCartaoOpen(true) }
  const selectDinheiro = (trocoTxt) => { setDinheiroOpen(false); selectPayment({ id: 'dinheiro', name: 'Dinheiro', subtitle: trocoTxt, online: false }) }
  const selectCartao = (brand) => { setCartaoOpen(false); selectPayment({ id: 'cartao', name: 'Cartão', subtitle: brand, online: false }) }
  const selectPixFromSheet = () => { setDinheiroOpen(false); setCartaoOpen(false); selectPayment(PIX_OPT) }

  const toggleCashback = () => {
    setUseCashback((v) => { setToast(!v ? 'Cashback aplicado' : 'Cashback removido'); return !v })
  }

  const handleMainButton = () => {
    if (done) {
      trackEvent(EVENTS.PAYMENT_METHOD_CONFIRMED, {
        payment_method: payment.id,
        delivery_type: where?.kind || where?.id,
        total: totalFinal,
        used_cashback: useCashback && cashbackDiscount > 0,
      })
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
      const routes = { pix: '/pagamento/pix', nupay: '/pagamento/nupay', gpay: '/pagamento/gpay', applepay: '/pagamento/applepay' }
      navigate(routes[payment.id] || '/pedido-realizado')
      return
    }
    const missing = !where ? 'delivery' : 'payment'
    trackEvent(EVENTS.CHECKOUT_ERROR, { missing_field: missing })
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
              {(() => { const Icon = ICONS[where.icon] || ICONS.home; return <Icon size={18} className="shrink-0 text-neutral-700" /> })()}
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
            <button
              onClick={() => { const next = !payDeliveryOpen; setPayDeliveryOpen(next); if (next) trackEvent(EVENTS.CLICK_PAYMENT_METHODS_TAB, { tab: 'pagar_na_entrega' }) }}
              className="w-full flex items-center justify-between px-4 py-3"
            >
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
              <Trocar onClick={() => { trackEvent(EVENTS.CHANGE_PAYMENT_METHOD, { previous_method: payment?.id }); setPayment(null); setPayDeliveryOpen(false) }} />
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

      {/* Rodapé fixo */}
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

      {/* Sheets */}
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

      <MotivosPagarAgora
        open={motivosOpen}
        onClose={() => setMotivosOpen(false)}
        onPayNow={motivosPagarAgora}
        onDismiss={motivosOk}
      />

      <DinheiroSheet
        open={dinheiroOpen}
        onClose={() => setDinheiroOpen(false)}
        total={totalFinal}
        onSemTroco={() => selectDinheiro('Sem troco')}
        onConfirm={(txt) => selectDinheiro(txt)}
        onPix={selectPixFromSheet}
      />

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
