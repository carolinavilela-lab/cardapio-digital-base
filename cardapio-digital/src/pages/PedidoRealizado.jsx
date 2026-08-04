import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Check, DollarSign } from 'lucide-react'
import { WhatsAppIcon } from '../components/ui/WhatsAppIcon'
import { useOrder } from '../context/OrderContext'
import { useCart } from '../context/CartContext'
import { CASHBACK_BALANCE, formatBRL } from '../data/menu'
import { trackEvent, EVENTS } from '../lib/amplitude'

export function PedidoRealizado() {
  const navigate = useNavigate()
  const { cashbackEarned } = useOrder()
  const { clear } = useCart()
  const [leaving, setLeaving] = useState(false)

  const saldo = CASHBACK_BALANCE + 18.0 + (cashbackEarned || 0)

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
      <header className="flex items-center justify-between px-4 py-3 bg-white border-b border-neutral-100 shrink-0">
        <span className="font-brand font-medium text-[14px] leading-none text-neutral-900">Pedido realizado</span>
        <span className="bg-primary text-white font-brand font-medium text-[12px] leading-none px-2 py-1 rounded">
          Muito obrigado
        </span>
      </header>

      <div className="flex-1 flex flex-col pt-4">
        <div className="flex-1 bg-white rounded-t-[24px] flex flex-col">

          {/* Check + título */}
          <div className="flex flex-col items-center gap-2 pt-4 pb-2 px-4">
            <span className="w-6 h-6 rounded-full bg-success flex items-center justify-center shrink-0">
              <Check size={14} strokeWidth={3} className="text-white" />
            </span>
            <p className="font-brand font-bold text-[18px] text-neutral-900">Pedido realizado</p>
          </div>

          <div className="h-px bg-neutral-100 w-full" />

          {/* Acompanhe + botão WhatsApp */}
          <div className="flex flex-col gap-4 items-center px-4 py-4">
            <p className="font-brand text-[14px] text-neutral-900">Acompanhe o status do seu pedido</p>
            <button
              onClick={handleWhatsApp}
              disabled={leaving}
              className="w-full flex items-center justify-center gap-2 px-4 py-[15px] bg-success rounded-[8px] text-white font-brand font-bold text-[14px] active:scale-[0.99] transition-transform disabled:opacity-70"
            >
              <WhatsAppIcon className="w-5 h-5" />
              {leaving ? 'Abrindo...' : 'Continuar no WhatsApp'}
            </button>
          </div>

          <div className="h-px bg-neutral-100 w-full" />

          {/* Cashback row */}
          <div className="flex items-center justify-between px-4 py-3">
            <div className="bg-cashback-light flex items-center gap-1 px-1.5 py-1 rounded-[8px]">
              <span className="w-4 h-4 rounded-full bg-cashback flex items-center justify-center shrink-0">
                <DollarSign size={9} strokeWidth={2.5} className="text-white" />
              </span>
              <span className="font-brand text-[11px] text-neutral-900">
                <b className="font-semibold">+ R$ {formatBRL(cashbackEarned || 0)}</b>{' '}
                <span className="font-normal">de cashback</span>
              </span>
            </div>
            <span className="font-brand text-[11px] text-neutral-900">
              Saldo total R$ {formatBRL(saldo)}
            </span>
          </div>

          <div className="h-px bg-neutral-100 w-full" />

          {/* Banner Coca-Cola */}
          <div className="flex-1 flex items-center justify-center px-4 py-4">
            <img
              src="/img/banner-coca-cola.png"
              alt="Coca-Cola"
              className="w-[300px] h-[250px] object-cover rounded-[6px]"
            />
          </div>

        </div>
      </div>
    </div>
  )
}
