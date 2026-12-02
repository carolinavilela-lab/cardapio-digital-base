import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Check, RotateCcw, Info, Heart } from 'lucide-react'
import { BottomSheet } from '../components/molecules/BottomSheet'
import { WhatsAppIcon } from '../components/ui/WhatsAppIcon'
import { useOrder } from '../context/OrderContext'
import { useCart } from '../context/CartContext'
import { formatBRL } from '../data/menu'
import { trackEvent, EVENTS } from '../lib/amplitude'

export function PedidoRealizado() {
  const navigate = useNavigate()
  const { cashbackEarned } = useOrder()
  const { clear } = useCart()
  const [leaving, setLeaving] = useState(false)
  const [cashbackInfo, setCashbackInfo] = useState(false)

  useEffect(() => {
    trackEvent(EVENTS.ORDER_PLACED)
    trackEvent(EVENTS.ORDER_PLACED_CALLBACK, { cashback_earned: cashbackEarned || 0 })
  }, [])

  const handleWhatsApp = () => {
    setLeaving(true)
    setTimeout(() => {
      clear()
      navigate('/')
    }, 1500)
  }

  return (
    <div className="max-w-[440px] mx-auto bg-neutral-100 min-h-screen flex flex-col">
      <header className="flex items-center px-4 py-4 bg-white border-b border-neutral-100 shrink-0">
        <span className="font-brand font-medium text-[14px] leading-none text-neutral-900">Pedido realizado</span>
      </header>

      <div className="flex-1 flex flex-col pt-4">
        {/* Check + título + WhatsApp */}
        <div className="bg-white rounded-t-[24px] flex flex-col">
          <div className="flex flex-col items-center gap-3 pt-14 pb-6 px-4">
            <span className="w-6 h-6 rounded-full bg-success flex items-center justify-center shrink-0">
              <Check size={14} strokeWidth={3} className="text-white" />
            </span>
            <p className="font-brand font-bold text-[18px] text-neutral-900">Pedido realizado</p>
          </div>

          <div className="h-px bg-neutral-100 w-full" />

          <div className="flex flex-col gap-4 items-center px-4 pt-4 pb-12">
            <p className="font-brand text-[14px] text-neutral-900">Acompanhe a entrega do seu pedido</p>
            <button
              onClick={handleWhatsApp}
              disabled={leaving}
              className="w-full flex items-center justify-center gap-2 px-4 py-[15px] bg-success rounded-[8px] text-white font-brand font-bold text-[14px] active:scale-[0.99] transition-transform disabled:opacity-70"
            >
              <WhatsAppIcon className="w-5 h-5" />
              {leaving ? 'Abrindo...' : 'Continuar no WhatsApp'}
            </button>
          </div>
        </div>

        {/* Card de cashback (abre a bottom sheet) */}
        <div className="px-4 py-4">
          <button
            onClick={() => setCashbackInfo(true)}
            className="w-full flex items-center gap-3 bg-white rounded-[12px] px-4 py-4 text-left active:scale-[0.99] transition-transform"
          >
            <span className="w-10 h-10 rounded-full bg-cashback-light flex items-center justify-center shrink-0 relative">
              <RotateCcw size={24} strokeWidth={1.6} className="text-neutral-900 absolute" />
              <span className="font-brand font-bold text-[10px] text-neutral-900">$</span>
            </span>
            <span className="flex flex-col">
              <span className="font-brand text-[14px] leading-tight text-neutral-900">
                Peça de novo com <b className="font-bold">R$ {formatBRL(cashbackEarned || 0)}</b> de cashback
              </span>
              <span className="flex items-center gap-1 font-brand text-[11px] text-neutral-700 mt-0.5">
                Quando seu pedido chegar, você já pode usar!
                <Info size={11} />
              </span>
            </span>
          </button>
        </div>

        {/* Banner do anunciante + agradecimento */}
        <div className="flex-1 bg-white flex flex-col items-center gap-4 px-4 pt-4 pb-6">
          <img
            src="/img/banner-coca-cola.png"
            alt="Coca-Cola"
            className="w-[300px] h-[250px] object-cover rounded-[6px]"
          />
          <p className="flex items-center gap-2 font-brand font-bold text-[13px] text-neutral-900">
            <Heart size={18} className="text-primary" />
            Muito obrigado
          </p>
        </div>
      </div>

      <CashbackInfoSheet isOpen={cashbackInfo} onClose={() => setCashbackInfo(false)} />
    </div>
  )
}

function CashbackInfoSheet({ isOpen, onClose }) {
  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={onClose}
    >
      <div className="flex flex-col items-center px-5 pt-2 pb-5">
        <img src="/img/cashback-badge.png" alt="Cashback" className="w-[264px] h-auto" />
        <h2 className="font-brand font-bold text-[16px] text-neutral-900 mt-4 mb-5">Como funciona o cashback?</h2>
        <ul className="list-disc pl-5 flex flex-col gap-4 font-brand text-[13px] leading-[20px] text-neutral-900">
          <li><b className="font-bold">Confirmação rápida:</b> Assim que o pedido é concluído, liberamos seu saldo.</li>
          <li><b className="font-bold">Tempo de liberação:</b> Seu saldo fica pronto para ser usado em novos pedidos assim que liberado.</li>
        </ul>
        <button
          onClick={onClose}
          className="w-full mt-6 py-[15px] rounded-lg bg-primary text-white font-brand font-bold text-[14px] active:scale-[0.99] transition-transform"
        >
          Ok, entendi
        </button>
      </div>
    </BottomSheet>
  )
}
