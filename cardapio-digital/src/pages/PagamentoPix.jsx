import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { Copy } from 'lucide-react'
import { LoadingScreen } from '../components/checkout/LoadingScreen'
import { trackEvent, EVENTS } from '../lib/amplitude'
import { PIX_CODE, DELAY_LOADING, DELAY_COPY_FEEDBACK } from '../data/constants'

function Timer({ seconds }) {
  const total = 299
  const r = 70
  const c = 2 * Math.PI * r
  const offset = c * (1 - seconds / total)
  const mm = String(Math.floor(seconds / 60)).padStart(1, '0')
  const ss = String(seconds % 60).padStart(2, '0')
  return (
    <div className="relative w-[136px] h-[136px]">
      <svg className="w-full h-full -rotate-90" viewBox="0 0 160 160">
        <circle cx="80" cy="80" r={r} fill="none" className="stroke-neutral-100" strokeWidth="10" />
        <circle cx="80" cy="80" r={r} fill="none" className="stroke-pix" strokeWidth="10" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={offset} />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center font-brand font-bold text-[32px] text-neutral-700">
        {mm}:{ss}
      </span>
    </div>
  )
}

export function PagamentoPix() {
  const navigate = useNavigate()
  const [generating, setGenerating] = useState(true)
  const [seconds, setSeconds] = useState(300)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const id = setTimeout(() => {
      setGenerating(false)
      trackEvent(EVENTS.PIX_PAYMENT)
    }, DELAY_LOADING)
    return () => clearTimeout(id)
  }, [])

  const paidRef = useRef(false)

  useEffect(() => {
    if (generating) return
    const id = setInterval(() => setSeconds((s) => {
      if (s === 1) {
        trackEvent(EVENTS.PIX_KEY_EXPIRED)
        if (!paidRef.current) trackEvent(EVENTS.PAYMENT_FAILED, { method: 'pix', reason: 'timeout' })
      }
      return s > 0 ? s - 1 : 0
    }), 1000)
    return () => clearInterval(id)
  }, [generating])

  const handleCopy = () => {
    paidRef.current = true
    navigator.clipboard?.writeText(PIX_CODE).catch(() => {})
    trackEvent(EVENTS.COPY_PIX_KEY)
    setCopied(true)
    setTimeout(() => navigate('/pedido-realizado'), DELAY_COPY_FEEDBACK)
  }

  if (generating) return <LoadingScreen text="Gerando chave Pix..." />

  return (
    <div className="max-w-[440px] mx-auto bg-neutral-100 min-h-screen flex flex-col relative">
      {/* Header */}
      <header className="flex items-center justify-between px-4 py-3 bg-white border-b border-neutral-100">
        <span className="font-brand font-medium text-[14px] leading-none text-neutral-900">Pagamento</span>
        <span className="bg-pix text-white font-brand font-medium text-[12px] leading-none px-2 py-1 rounded">
          Ambiente seguro
        </span>
      </header>

      <div className="flex-1 flex flex-col pt-4">
        <div className="flex-1 bg-white rounded-t-[24px] flex flex-col pb-28">
          {/* Aguardando */}
          <div className="flex items-center gap-2 px-4 py-4">
            <img src="/icons/pix.svg" alt="" className="w-8 h-8" />
            <span className="font-brand font-semibold text-[12px] leading-none text-neutral-700">Aguardando o pagamento Pix</span>
          </div>

          <div className="h-px bg-neutral-100 w-full" />

          {/* Timer centralizado verticalmente */}
          <div className="flex-1 flex flex-col items-center justify-center gap-4 px-4">
            <p className="font-brand font-medium text-[14px] text-neutral-700">Pague em até</p>
            <Timer seconds={seconds} />
          </div>

          {/* Campo chave Pix no final */}
          <div className="px-4 pb-4">
            <p className="font-brand text-[14px] text-neutral-900 mb-3">
              Pague com <b className="font-bold">Pix copia e cola:</b>
            </p>
            <div className="flex items-center gap-2 px-4 py-3 rounded-md border border-pix bg-white">
              <span className="flex-1 min-w-0 truncate font-brand font-medium text-[14px] text-neutral-900">{PIX_CODE}</span>
              <button onClick={handleCopy} aria-label="Copiar" className="shrink-0 text-pix active:scale-90 transition-transform">
                <Copy size={22} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Botão */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[440px] z-30 bg-white border-t border-neutral-100 p-4">
        <button onClick={handleCopy} className="w-full flex items-center justify-center gap-2 p-4 rounded-lg bg-pix text-white font-brand font-extrabold text-[14px] active:scale-[0.99] transition-transform">
          <Copy size={18} /> {copied ? 'Código copiado!' : 'Copiar código'}
        </button>
      </div>
    </div>
  )
}
