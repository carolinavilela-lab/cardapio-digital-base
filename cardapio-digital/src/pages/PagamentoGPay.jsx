import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { LoadingScreen } from '../components/checkout/LoadingScreen'
import { trackEvent, EVENTS } from '../lib/amplitude'

export function PagamentoGPay() {
  const navigate = useNavigate()
  const [processing, setProcessing] = useState(false)

  useEffect(() => {
    trackEvent(EVENTS.DIGITAL_WALLET_PAYMENT, { method: 'gpay' })
  }, [])

  const handlePay = () => {
    trackEvent(EVENTS.PAY_WITH_DIGITAL_WALLET, { method: 'gpay' })
    setProcessing(true)
    setTimeout(() => navigate('/pedido-realizado'), 2000)
  }

  if (processing) return <LoadingScreen text="Processando o pagamento..." />

  return (
    <div className="max-w-[440px] mx-auto bg-neutral-100 min-h-screen flex flex-col relative">
      <header className="flex items-center justify-between px-4 py-3 bg-white border-b border-neutral-100">
        <span className="font-brand font-medium text-[14px] leading-none text-neutral-900">Pagamento</span>
        <span className="bg-neutral-900 text-white font-brand font-medium text-[12px] leading-none px-2 py-1 rounded">
          Ambiente seguro
        </span>
      </header>

      <div className="flex-1 flex flex-col pt-4">
        <div className="flex-1 bg-white rounded-t-[24px] px-4 pt-5 pb-28">
          <img src="/icons/gpay.svg" alt="Google Pay" className="h-8" />
          <h1 className="font-brand font-bold text-[20px] text-neutral-900 mt-4">Pague agora com Google Pay</h1>
          <p className="font-brand text-[14px] text-neutral-700 mt-1">
            Ao prosseguir, você será redirecionado para finalizar o pagamento dentro de sua carteira.
          </p>
        </div>
      </div>

      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[440px] z-30 bg-white border-t border-neutral-100 p-4">
        <button onClick={handlePay} className="w-full flex items-center justify-center gap-3 p-4 rounded-lg bg-neutral-900 text-white active:scale-[0.99] transition-transform">
          <img src="/icons/gpay-mark-white.svg" alt="Google Pay" className="h-6" />
          <span className="w-px h-5 bg-white/30" />
          <span className="font-brand font-semibold text-[14px] tracking-wide">VISA •••• 1234</span>
        </button>
      </div>
    </div>
  )
}
