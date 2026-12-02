import { useState, useRef, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'
import { useOrder } from '../context/OrderContext'
import { LoadingScreen } from '../components/checkout/LoadingScreen'
import { trackEvent, EVENTS } from '../lib/amplitude'

// Mock "banco de dados" de clientes (telefone só dígitos -> nome)
const mockCustomers = {
  '11999999999': 'Maria Antônia Silveira',
}

const formatPhone = (digits) => {
  const d = digits.slice(0, 11)
  if (d.length === 0) return ''
  if (d.length <= 2) return `(${d}`
  if (d.length <= 7) return `(${d.slice(0, 2)}) ${d.slice(2)}`
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`
}

function Field({ label, active, children }) {
  return (
    <div className="flex flex-col gap-2">
      <label className="font-brand font-bold text-[13px] leading-[18px] text-neutral-900">{label}</label>
      <div
        className={`flex items-center h-[51px] px-4 rounded-lg border bg-white transition-colors ${
          active ? 'border-primary' : 'border-neutral-300'
        }`}
      >
        {children}
      </div>
    </div>
  )
}

export function Identificacao() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const { setCustomer } = useOrder()

  const [phone, setPhone] = useState('')
  const [name, setName] = useState('')
  const [searchedDone, setSearchedDone] = useState(false)
  const [phase, setPhase] = useState('input') // input | searching | saving
  const [phoneFocused, setPhoneFocused] = useState(true)
  const [nameFocused, setNameFocused] = useState(false)
  const nameRef = useRef(null)

  useEffect(() => {
    trackEvent(EVENTS.IDENTITY_FORM)
  }, [])

  const handlePhone = (e) => {
    const digits = e.target.value.replace(/\D/g, '').slice(0, 11)
    setPhone(digits)

    // Ao completar o número, busca no "banco"
    if (digits.length === 11 && !searchedDone) {
      setPhase('searching')
      setTimeout(() => {
        setName((prev) => mockCustomers[digits] || prev)
        setSearchedDone(true)
        setPhase('input')
      }, 1600)
    }
  }

  // Foca o campo de nome assim que ele aparece e dispara o evento de modal
  useEffect(() => {
    if (searchedDone && nameRef.current) {
      nameRef.current.focus()
      trackEvent(EVENTS.IDENTITY_CONFIRM_MODAL)
    }
  }, [searchedDone])

  const canSubmit = phone.length === 11 && name.trim().length > 0

  const handleSubmit = () => {
    if (!canSubmit) return
    trackEvent(EVENTS.IDENTITY_CONFIRM_MODAL_BUTTON)
    setPhase('saving')
    setTimeout(() => {
      setCustomer({ name: name.trim(), phone })
      navigate(searchParams.get('returnTo') || '/checkout')
    }, 1600)
  }

  if (phase === 'searching') return <LoadingScreen text="Buscando seus dados..." />
  if (phase === 'saving') return <LoadingScreen text="Salvando em ambiente seguro..." />

  return (
    <div className="max-w-[440px] mx-auto bg-white min-h-screen relative">
      {/* Header */}
      <header className="flex items-center justify-between px-4 py-2 border-b border-neutral-100">
        <div className="flex items-center gap-2 py-1">
          <button onClick={() => navigate(-1)} aria-label="Voltar" className="text-neutral-900 active:scale-90 transition-transform">
            <ChevronLeft size={20} />
          </button>
          <span className="font-brand font-medium text-[14px] leading-none text-neutral-900">Quase lá! Identifique-se</span>
        </div>
        <span className="bg-success text-white font-brand font-medium text-[12px] leading-none px-1.5 py-1 rounded">
          Ambiente seguro
        </span>
      </header>

      {/* WhatsApp */}
      <div className="p-4">
        <Field label="Seu número de WhatsApp é:" active={phoneFocused}>
          <input
            type="tel"
            inputMode="numeric"
            value={formatPhone(phone)}
            onChange={handlePhone}
            onFocus={() => setPhoneFocused(true)}
            onBlur={() => setPhoneFocused(false)}
            placeholder="(_ _) _ _ _ _ _ - _ _ _ _"
            autoFocus
            className="flex-1 min-w-0 bg-transparent outline-none font-brand text-[14px] text-neutral-900 placeholder:text-neutral-900"
          />
        </Field>
      </div>

      {/* Nome (sempre visível; preenchido automaticamente se o número já é cliente) */}
      <div className="px-4 pb-4">
        <Field label="Seu nome e sobrenome:" active={nameFocused}>
          <input
            ref={nameRef}
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value.replace(/[0-9]/g, ''))}
            onFocus={() => setNameFocused(true)}
            onBlur={() => setNameFocused(false)}
            placeholder="Nome e sobrenome"
            className="flex-1 min-w-0 bg-transparent outline-none font-brand text-[14px] text-neutral-900 placeholder:text-neutral-700"
          />
        </Field>
      </div>

      {/* Helper */}
      <div className="px-4 pt-6">
        <p className="text-center font-brand text-[12px] leading-[18px] text-neutral-700">
          Usamos seu WhatsApp para avisar o andamento do seu pedido.<br />Seus dados estão seguros.
        </p>
      </div>

      {/* Bottom bar */}
      <div
        className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[440px] z-30 bg-white border-t-2 border-neutral-100 p-4"
        style={{ boxShadow: '0 -5px 20px rgba(0,0,0,0.12)' }}
      >
        <button
          onClick={handleSubmit}
          disabled={!canSubmit}
          className={`w-full flex items-center justify-center px-4 py-[15px] rounded-lg font-brand font-extrabold text-[14px] transition-colors ${
            canSubmit ? 'bg-primary text-white active:scale-[0.99]' : 'bg-neutral-300 text-neutral-700'
          }`}
        >
          Avançar
        </button>
      </div>
    </div>
  )
}
