import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Apple, ChevronRight, Fingerprint, X } from 'lucide-react'
import { useOrder } from '../context/OrderContext'
import { formatBRL } from '../data/menu'
import { trackEvent, EVENTS } from '../lib/amplitude'

export function PagamentoApplePay() {
  const navigate = useNavigate()
  const { orderTotal } = useOrder()

  useEffect(() => {
    trackEvent(EVENTS.DIGITAL_WALLET_PAYMENT, { method: 'applepay', total: orderTotal })
    const id = setTimeout(() => navigate('/pedido-realizado'), 2800)
    return () => clearTimeout(id)
  }, [navigate])

  return (
    <div className="max-w-[440px] mx-auto min-h-screen relative bg-neutral-700">
      {/* Bottom sheet Apple Pay */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[440px] bg-white rounded-t-[16px] animate-slide-up px-4 pt-4 pb-8">
        {/* Topo */}
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1 font-brand font-semibold text-[18px] text-neutral-900">
            <Apple size={18} className="fill-neutral-900" /> Pay
          </span>
          <button onClick={() => navigate('/checkout')} aria-label="Fechar" className="w-7 h-7 rounded-full bg-neutral-100 flex items-center justify-center text-neutral-700">
            <X size={16} />
          </button>
        </div>

        {/* Cartão */}
        <div className="mt-5 flex items-center gap-3 rounded-xl border border-neutral-100 p-3 shadow-sm">
          <div className="w-12 h-8 rounded bg-gradient-to-br from-neutral-900 to-neutral-700 shrink-0" />
          <div className="flex-1 min-w-0">
            <p className="font-brand font-semibold text-[13px] text-neutral-900 truncate">Banco Inter Platinum Master...</p>
            <p className="font-brand text-[12px] text-neutral-700">•••• 7075</p>
          </div>
          <ChevronRight size={18} className="text-neutral-300" />
        </div>

        {/* Valor */}
        <div className="mt-3 flex items-center justify-between border-t border-neutral-100 pt-3">
          <div>
            <p className="font-brand text-[12px] text-neutral-700">Pagar Fast Burguer</p>
            <p className="font-brand font-bold text-[20px] text-neutral-900">R$ {formatBRL(orderTotal || 0)}</p>
          </div>
          <ChevronRight size={18} className="text-neutral-300" />
        </div>

        {/* Processando */}
        <div className="mt-6 flex flex-col items-center gap-2">
          <Fingerprint size={40} className="text-primary animate-pulse" />
          <span className="font-brand font-medium text-[14px] text-neutral-900">Processando o Pagamento</span>
        </div>
      </div>
    </div>
  )
}
