import { Fragment, useState, useEffect, useRef, useLayoutEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ChevronLeft, ChevronDown, ChevronUp,
  User, DollarSign, CheckCircle2, Clock, X,
} from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useOrder } from '../context/OrderContext'
import {
  deliveryOptions, savedAddresses, onlinePayments, onDeliveryPayments, cardBrands,
} from '../data/checkout'
import { formatBRL } from '../data/menu'
import { MultiPagamento } from '../components/checkout/MultiPagamento'
import { CartaoCreditoFlow } from '../components/checkout/CartaoCreditoFlow'
import { LoadingScreen } from '../components/checkout/LoadingScreen'
import { partTitle, partDetail } from '../components/checkout/multiPayment'
import { useCheckoutTotals } from '../hooks/useCheckoutTotals'
import { trackEvent, EVENTS } from '../lib/amplitude'
import { CheckoutDiscounts } from '../components/checkout/CheckoutDiscounts'
import { BottomSheet } from '../components/molecules/BottomSheet'
import {
  ICONS, PIX_OPT,
  Trocar, Radio, Box, ActiveBox, DoneBox, Divider,
  DeliveryRow, PagueAgoraBand, PaymentRow, PaymentIcon, FastTag,
  Totals, DinheiroSheet, MotivosPagarAgora,
} from '../components/checkout/CheckoutPieces'

const STICKY_H = 56

// Rótulo do card de "onde receber" depois de escolhido
const WHERE_LABEL = { pickup: 'Buscar no local', local: 'Consumir no local' }

const formatPhone = (d = '') => {
  d = d.replace(/\D/g, '')
  if (d.length < 11) return d
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`
}

export function Checkout() {
  const navigate = useNavigate()
  const { total: subtotal, items: cartItems } = useCart()
  const {
    customer, newAddress, setNewAddress, setOrderTotal, setCashbackEarned, setDelivery, placeOrder,
    savedCards, addSavedCard, verifiedPhone, setVerifiedPhone,
  } = useOrder()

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
  // Desconto do pedido: 'cashback' | id do cupom | null (só um por pedido)
  const [discountId, setDiscountId] = useState(null)
  const [obsOpen, setObsOpen] = useState(false)
  const [toast, setToast] = useState(null)
  const [shakeBox, setShakeBox] = useState(null)
  const [motivosOpen, setMotivosOpen] = useState(false)
  const [pendingMethod, setPendingMethod] = useState(null)
  const [dinheiroOpen, setDinheiroOpen] = useState(false)
  const [cartaoOpen, setCartaoOpen] = useState(false)
  const [multiOpen, setMultiOpen] = useState(false)
  const [creditoOpen, setCreditoOpen] = useState(false)
  const [processing, setProcessing] = useState(false)

  const ondeRef = useRef(null)
  const pagRef = useRef(null)
  const doneRef = useRef(null)
  const bottomRef = useRef(null)
  const [bottomH, setBottomH] = useState(180)

  const done = where && payment
  const { deliveryFee, conv, cashbackEarn, discount, discountLabel, totalFinal } = useCheckoutTotals({
    subtotal, where, payment, discountId,
  })

  useEffect(() => {
    if (!toast) return
    const id = setTimeout(() => setToast(null), 2600)
    return () => clearTimeout(id)
  }, [toast])

  useLayoutEffect(() => {
    if (bottomRef.current) setBottomH(bottomRef.current.offsetHeight)
  }, [where, payment, discountId])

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
    const toastByMethod = { dinheiro: 'Dinheiro selecionado', cartao: 'Cartão selecionado' }
    setToast(opt.savedCard ? 'Cartão de crédito selecionado' : toastByMethod[opt.id] || 'Forma de pagamento selecionada')
    setTimeout(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' }), 90)
  }

  const onChooseOnDelivery = (method) => { setPendingMethod(method); setMotivosOpen(true) }
  const motivosPagarAgora = () => { setMotivosOpen(false); setPayDeliveryOpen(false); setTimeout(() => scrollToBox(pagRef), 90) }
  const motivosOk = () => {
    setMotivosOpen(false)
    if (pendingMethod === 'dinheiro') setDinheiroOpen(true)
    else if (pendingMethod === 'multi') setMultiOpen(true)
    else setCartaoOpen(true)
  }
  const selectMulti = (parts) => {
    setMultiOpen(false)
    window.scrollTo({ top: 0 })
    selectPayment({ id: 'multi', name: 'Usar mais de uma forma de pagamento', online: false, parts, subtitle: parts.map((p) => `${partTitle(p)} R$ ${formatBRL(p.valor)}`).join(' + ') })
  }
  const selectDinheiro = (trocoTxt) => { setDinheiroOpen(false); selectPayment({ id: 'dinheiro', name: 'Dinheiro', subtitle: trocoTxt, online: false }) }
  const selectCartao = (brand) => { setCartaoOpen(false); selectPayment({ id: 'cartao', name: 'Cartão', subtitle: brand, online: false }) }
  // Cartão de crédito novo: abre a jornada (OTP na 1ª vez → cadastro iFood Pago)
  const onCardSaved = (card) => { addSavedCard(card); setCreditoOpen(false); window.scrollTo({ top: 0 }); selectPayment(card) }
  // Cartões ficam vinculados ao telefone que passou pelo OTP: trocar o número esconde os cartões
  const phoneDigits = (customer?.phone || '').replace(/\D/g, '')
  const myCards = savedCards.filter((c) => c.phone === phoneDigits)
  const ADD_CARD = { id: 'credito', name: 'Adicionar cartão de crédito', desc: 'Aceitamos as principais bandeiras', iconKind: 'cardAdd', chevron: true, online: true }
  const onlineList = onlinePayments.flatMap((opt) => (opt.id !== 'credito' ? [opt] : myCards.length ? [...myCards, ADD_CARD] : [opt]))
  const onChooseOnline = (opt) => {
    if (opt.id === 'credito') {
      trackEvent(EVENTS.PAYMENT_METHOD_OPTION, { payment_method: 'credito', payment_name: opt.name, online: true })
      setToast(null)
      setCreditoOpen(true)
      return
    }
    selectPayment(opt)
  }
  const selectPixFromSheet = () => { setDinheiroOpen(false); setCartaoOpen(false); selectPayment(PIX_OPT) }

  // Descontos: aplicar cashback ou um cupom troca a lista pelo card "aplicado"
  const applyDiscount = (id) => {
    setDiscountId(id)
    setToast(id === 'cashback' ? 'Cashback aplicado' : 'Cupom aplicado')
  }

  const handleMainButton = () => {
    if (done) {
      trackEvent(EVENTS.PAYMENT_METHOD_CONFIRMED, {
        payment_method: payment.id,
        delivery_type: where?.kind || where?.id,
        total: totalFinal,
        used_cashback: discountId === 'cashback' && discount > 0,
        coupon_id: discountId && discountId !== 'cashback' ? discountId : undefined,
      })
      setOrderTotal(totalFinal)
      setCashbackEarned(cashbackEarn)
      const addr = where ? `${where.title}${where.subtitle ? ' — ' + where.subtitle : ''}` : ''
      setDelivery({ type: 'delivery', address: addr })
      placeOrder({
        paymentMethod: payment.savedCard ? 'credito' : payment.id,
        paymentSubtitle: payment.savedCard ? `${payment.name} ${payment.desc}` : payment.subtitle || '',
        deliveryKind: where?.kind || 'address',
        address: addr,
        items: cartItems,
        subtotal,
        deliveryFee,
        convenienceFee: conv,
        total: totalFinal,
      })
      const routes = { pix: '/pagamento/pix', nupay: '/pagamento/nupay', gpay: '/pagamento/gpay', applepay: '/pagamento/applepay' }
      if (payment.savedCard) {
        setProcessing(true)
        setTimeout(() => navigate('/pedido-realizado'), 1800)
        return
      }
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

  const buttonLabel = !where ? 'Escolha onde receber' : !payment ? 'Escolha como pagar' : payment.savedCard ? 'Concluir pagamento' : payment.online ? 'Ir para pagamento' : 'Fazer pedido'

  const WhereIcon = where ? (ICONS[where.icon] || ICONS.home) : null

  return (
    <div className="max-w-[440px] mx-auto bg-neutral-100 min-h-screen relative">
      <header className="sticky top-0 z-30 flex items-center justify-between h-14 px-4 bg-white">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('/carrinho')} aria-label="Voltar" className="text-neutral-900 active:scale-90 transition-transform">
            <ChevronLeft size={22} />
          </button>
          <span className="font-brand font-medium text-[14px] leading-none text-neutral-900">Finalizar pedido</span>
        </div>
        {!done && (
          <span className="bg-success text-white font-brand font-medium text-[12px] leading-none px-1.5 py-1 rounded">Ambiente seguro</span>
        )}
      </header>

      <div className="flex flex-col gap-3 py-4" style={{ paddingBottom: bottomH + 24 }}>
        {/* Quem */}
        <DoneBox label="Será entregue para">
          <div className="flex items-center gap-3 px-4 py-5">
            <User size={18} className="text-neutral-700 shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="font-brand font-semibold text-[13px] leading-tight text-neutral-900 truncate">{customer?.name || 'Cliente'}</p>
              <p className="font-brand text-[12px] leading-tight text-neutral-700 mt-1">{formatPhone(customer?.phone)}</p>
            </div>
            <Trocar onClick={() => navigate('/identificacao?returnTo=/checkout')} />
          </div>
        </DoneBox>

        {/* Onde */}
        {!where ? (
          <ActiveBox title="Escolha onde receber" boxRef={ondeRef} shake={shakeBox === 'onde'}>
            {deliveryOptions.map((opt, i) => (
              <Fragment key={opt.id}>
                {i > 0 && <Divider />}
                <DeliveryRow opt={opt} onSelect={() => onChooseDelivery(opt)} />
              </Fragment>
            ))}
            {savedList.length > 0 && (
              <div className="bg-neutral-100 px-4 py-2">
                <p className="font-brand font-medium text-[12px] text-neutral-900">Meus endereços</p>
              </div>
            )}
            {savedList.map((opt, i) => (
              <Fragment key={opt.id}>
                {i > 0 && <Divider />}
                <DeliveryRow opt={opt} onSelect={() => selectWhere(opt)} onDelete={() => setConfirmDelete(opt)} />
              </Fragment>
            ))}
          </ActiveBox>
        ) : (
          <DoneBox label={WHERE_LABEL[where.kind] || 'No local'}>
            <div className="flex items-center gap-3 px-4 py-4">
              <WhereIcon size={18} className="shrink-0 text-neutral-700" />
              <div className="flex-1 min-w-0">
                <p className="font-brand font-semibold text-[13px] leading-tight text-neutral-900">{where.title}</p>
                {where.subtitle && (
                  <p className={`font-brand text-[12px] leading-snug mt-1 ${where.subtitleGreen ? 'text-success font-bold' : 'text-neutral-700'}`}>
                    {where.subtitle}
                  </p>
                )}
              </div>
              <Trocar onClick={() => { setWhere(null); setPayment(null); setPayDeliveryOpen(false) }} />
            </div>
            {where.time && (
              <>
                <Divider />
                <p className="flex items-center gap-2 px-4 py-3 font-brand font-medium text-[12px] leading-none text-neutral-900">
                  <Clock size={16} className="text-primary shrink-0" /> Previsão: {where.time}
                </p>
              </>
            )}
          </DoneBox>
        )}

        {/* Pagamento */}
        {where && !payment && (
          <ActiveBox title="Escolha como pagar" boxRef={pagRef} shake={shakeBox === 'pagamento'}>
            <PagueAgoraBand />
            {onlineList.map((opt, i) => (
              <Fragment key={opt.id}>
                {i > 0 && <Divider />}
                <PaymentRow opt={opt} tall onSelect={() => onChooseOnline(opt)} />
              </Fragment>
            ))}
            <button
              onClick={() => { const next = !payDeliveryOpen; setPayDeliveryOpen(next); if (next) trackEvent(EVENTS.CLICK_PAYMENT_METHODS_TAB, { tab: 'pagar_na_entrega' }) }}
              className="w-full flex items-center justify-between px-4 py-4 bg-neutral-100"
            >
              <span className="font-brand font-medium text-[14px] text-neutral-900">Pagar na entrega</span>
              {payDeliveryOpen ? <ChevronUp size={18} className="text-neutral-700" /> : <ChevronDown size={18} className="text-neutral-700" />}
            </button>
            {payDeliveryOpen && onDeliveryPayments.map((opt) => (
              <Fragment key={opt.id}>
                <Divider />
                <PaymentRow opt={opt} onSelect={() => onChooseOnDelivery(opt.id)} />
              </Fragment>
            ))}
          </ActiveBox>
        )}
        {payment && payment.id === 'multi' && (
          <DoneBox label="Pagamento" boxRef={doneRef}>
            <div className="flex items-center gap-3 px-4 py-4">
              <div className="flex-1 min-w-0">
                <p className="font-brand font-semibold text-[14px] leading-tight text-neutral-900">{payment.name}</p>
                <div className="flex gap-6 mt-3">
                  {payment.parts.map((p, i) => (
                    <div key={i} className="min-w-0">
                      <p className="font-brand text-[12px] leading-tight text-neutral-700">{partTitle(p)}</p>
                      <p className="font-brand font-semibold text-[12px] leading-tight text-neutral-900 mt-1">R$ {formatBRL(p.valor)}</p>
                      <p className="font-brand text-[11px] leading-tight text-neutral-700 mt-1">{partDetail(p)}</p>
                    </div>
                  ))}
                </div>
              </div>
              <Trocar onClick={() => { trackEvent(EVENTS.CHANGE_PAYMENT_METHOD, { previous_method: payment?.id }); setMultiOpen(true) }} />
            </div>
          </DoneBox>
        )}
        {payment && payment.id !== 'multi' && (
          <DoneBox label="Pagamento" boxRef={doneRef}>
            <div className="flex items-center gap-3 px-4 py-4">
              {payment.online && <span className="self-start mt-0.5"><PaymentIcon opt={payment} /></span>}
              <div className="flex-1 min-w-0">
                <p className="font-brand font-semibold text-[14px] leading-tight text-neutral-900">{payment.name}</p>
                <p className="font-brand text-[12px] leading-tight text-neutral-700 mt-1.5">{payment.online ? payment.desc : payment.subtitle}</p>
                {payment.fast && <FastTag />}
              </div>
              <Trocar onClick={() => { trackEvent(EVENTS.CHANGE_PAYMENT_METHOD, { previous_method: payment?.id }); setPayment(null); setPayDeliveryOpen(false) }} />
            </div>
          </DoneBox>
        )}

        {/* Extras quando tudo escolhido */}
        {done && (
          <>
            <CheckoutDiscounts appliedId={discountId} onApply={applyDiscount} onRemove={() => setDiscountId(null)} />

            <Box className="px-4 py-4">
              <button onClick={() => setObsOpen((o) => !o)} className="w-full flex items-center justify-between py-1">
                <span className="font-brand font-medium text-[14px] text-neutral-900">Observação</span>
                <ChevronDown size={18} className={`text-neutral-700 transition-transform ${obsOpen ? 'rotate-180' : ''}`} />
              </button>
              {obsOpen && (
                <textarea rows={2} placeholder="Ex.: Tocar a campainha" className="w-full mt-3 resize-none rounded-lg border border-neutral-300 p-3 font-brand text-[14px] text-neutral-900 placeholder:text-neutral-700 outline-none focus:border-primary transition-colors" />
              )}
            </Box>
          </>
        )}
      </div>

      {/* Rodapé fixo */}
      <div ref={bottomRef} className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[440px] z-30 bg-white border-t border-neutral-100">
        <div className="px-4 py-3 flex flex-col gap-1">
          <Totals
            subtotal={subtotal} where={where} deliveryFee={deliveryFee} conv={conv}
            discount={discount} discountLabel={discountLabel}
            total={done ? totalFinal : subtotal + deliveryFee} compact={!done}
          />
        </div>
        {done && (
          <>
            <div className="flex items-center gap-3 px-4 py-3 border-t border-neutral-100">
              <DollarSign size={18} className="text-primary shrink-0" />
              <span className="font-brand text-[13px] text-neutral-900">Ganhe 5% de cashback na próxima compra</span>
            </div>
            <p className="text-center font-brand text-[12px] leading-snug text-neutral-700 px-6 py-3 border-t border-neutral-100">
              Concordei com a <span className="text-primary font-medium">Política de Privacidade</span> da Anota AI.
            </p>
          </>
        )}
        <div className="px-4 pb-4 pt-2 border-t border-neutral-100">
          <button
            onClick={handleMainButton}
            className={`w-full flex items-center justify-center p-4 rounded-lg font-brand font-extrabold text-[14px] transition-colors ${done ? 'bg-primary text-white active:scale-[0.99]' : 'bg-neutral-300 text-neutral-700'}`}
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

      {multiOpen && (
        <MultiPagamento
          total={subtotal + deliveryFee}
          initialParts={payment?.id === 'multi' ? payment.parts : []}
          onBack={() => setMultiOpen(false)}
          onFinish={selectMulti}
        />
      )}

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

      {creditoOpen && (
        <CartaoCreditoFlow
          phone={customer?.phone}
          needsOtp={verifiedPhone !== (customer?.phone || '').replace(/\D/g, '')}
          onCancel={() => setCreditoOpen(false)}
          onPhoneVerified={() => setVerifiedPhone(customer?.phone)}
          onCardSaved={onCardSaved}
        />
      )}
      {processing && (
        <div className="fixed inset-0 z-50 bg-white"><LoadingScreen text="Processando o pagamento..." /></div>
      )}

      {toast && (
        <div className="fixed left-1/2 -translate-x-1/2 z-50 w-full max-w-[440px] animate-toast-in" style={{ top: STICKY_H }}>
          <div className="flex items-center gap-3 bg-success text-white px-4 py-3 shadow-lg">
            <CheckCircle2 size={22} className="shrink-0" />
            <span className="flex-1 font-brand font-semibold text-[14px] leading-snug">{toast}</span>
            <button onClick={() => setToast(null)} aria-label="Fechar" className="shrink-0 active:scale-90 transition-transform">
              <X size={18} />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
