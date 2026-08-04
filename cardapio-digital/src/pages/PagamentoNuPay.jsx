import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { AlertCircle } from 'lucide-react'
import { LoadingScreen } from '../components/checkout/LoadingScreen'
import { trackEvent, EVENTS } from '../lib/amplitude'

const formatCPF = (d) => {
  d = d.replace(/\D/g, '').slice(0, 11)
  let out = d
  if (d.length > 9) out = `${d.slice(0, 3)}.${d.slice(3, 6)}.${d.slice(6, 9)}-${d.slice(9)}`
  else if (d.length > 6) out = `${d.slice(0, 3)}.${d.slice(3, 6)}.${d.slice(6)}`
  else if (d.length > 3) out = `${d.slice(0, 3)}.${d.slice(3)}`
  return out
}

export function PagamentoNuPay() {
  const navigate = useNavigate()
  const [cpf, setCpf] = useState('')
  const [processing, setProcessing] = useState(false)
  const [shake, setShake] = useState(false)
  const [toast, setToast] = useState(null)
  const [focused, setFocused] = useState(true)
  const inputRef = useRef(null)

  const valid = cpf.replace(/\D/g, '').length === 11
  const autofillFiredRef = useRef(false)

  const handleCpfChange = (e) => {
    const digits = e.target.value.replace(/\D/g, '')
    setCpf(e.target.value)
    if (digits.length === 11 && !autofillFiredRef.current) {
      autofillFiredRef.current = true
      trackEvent(EVENTS.NUPAY_CPF_AUTOFILLED)
    }
  }

  useEffect(() => {
    if (!toast) return
    const id = setTimeout(() => setToast(null), 2600)
    return () => clearTimeout(id)
  }, [toast])

  const handleSubmit = () => {
    if (!valid) {
      inputRef.current?.focus()
      setShake(true)
      setTimeout(() => setShake(false), 600)
      setToast('Informe o CPF do titular para continuar')
      return
    }
    trackEvent(EVENTS.NUPAY_CPF_SAVED)
    setProcessing(true)
    setTimeout(() => navigate('/pedido-realizado'), 2000)
  }

  if (processing) return <LoadingScreen text="Processando o pagamento..." />

  return (
    <div className="max-w-[440px] mx-auto bg-neutral-100 min-h-screen flex flex-col relative">
      <header className="flex items-center justify-between px-4 py-3 bg-white border-b border-neutral-100">
        <span className="font-brand font-medium text-[14px] leading-none text-neutral-900">Pagamento</span>
        <span className="text-white font-brand font-medium text-[12px] leading-none px-2 py-1 rounded" style={{ backgroundColor: '#820AD1' }}>
          Ambiente seguro
        </span>
      </header>

      <div className="flex-1 flex flex-col pt-4">
        <div className="flex-1 bg-white rounded-t-[24px] px-4 pt-5 pb-28">
          <img src="/icons/nubank.svg" alt="" className="w-9 h-9 rounded-lg" />
          <h1 className="font-brand font-bold text-[18px] text-neutral-900 mt-3">Pague agora com NuPay</h1>
          <p className="font-brand text-[14px] text-neutral-700 mt-1">Você fará o pagamento com o app Nubank</p>

          <label className="block font-brand font-bold text-[13px] text-neutral-900 mt-5 mb-2">
            Informe o CPF do titular para continuar
          </label>
          <input
            ref={inputRef}
            value={formatCPF(cpf)}
            onChange={handleCpfChange}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            inputMode="numeric"
            placeholder="___.___.___-__"
            autoFocus
            className={`w-full h-[51px] px-4 rounded-lg border bg-white font-brand text-[14px] text-neutral-900 placeholder:text-neutral-700 outline-none transition-colors ${shake ? 'animate-shake' : ''} ${focused ? 'border-2 border-[#820AD1]' : 'border border-neutral-100'}`}
          />
        </div>
      </div>

      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[440px] z-30 bg-white border-t border-neutral-100 p-4">
        <button
          onClick={handleSubmit}
          className={`w-full flex items-center justify-center gap-2 p-4 rounded-lg font-brand font-extrabold text-[14px] transition-colors active:scale-[0.99] ${valid ? 'text-white' : 'bg-neutral-100 text-neutral-700'}`}
          style={valid ? { backgroundColor: '#820AD1' } : undefined}
        >
          <img src={valid ? '/icons/nu-active.svg' : '/icons/nu-disable.svg'} alt="" className="w-6 h-6" /> Continuar com Nubank
        </button>
      </div>

      {toast && (
        <div className="fixed bottom-[96px] left-1/2 -translate-x-1/2 z-50 w-[calc(100%-32px)] max-w-[408px] animate-toast-in">
          <div className="flex items-center gap-2 bg-neutral-900 text-white rounded-xl px-4 py-3 shadow-lg">
            <AlertCircle size={18} className="shrink-0" />
            <span className="font-brand font-medium text-[13px] leading-snug">{toast}</span>
          </div>
        </div>
      )}
    </div>
  )
}
