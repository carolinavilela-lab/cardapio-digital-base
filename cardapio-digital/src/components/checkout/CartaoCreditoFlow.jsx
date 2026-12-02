import { useState, useEffect, useRef } from 'react'
import { ChevronLeft, Lock, X, XCircle, MessageSquareWarning, Clock } from 'lucide-react'
import { BottomSheet } from '../molecules/BottomSheet'
import {
  onlyDigits, formatCardNumber, formatExpiry, formatCPF, formatPhoneBR,
  isValidCardNumber, isValidName, expiryStatus, isValidCPF, cardBrand,
} from './cardValidation'

const STEP_MS = 1800
// Código que simula erro de OTP (qualquer outro passa)
const WRONG_CODE = '000000'

function IfoodPagoLogo({ className = '' }) {
  return (
    <span className={`inline-flex items-baseline gap-0.5 italic font-brand leading-none text-[#A6123A] ${className}`} aria-label="iFood Pago">
      <span className="font-extrabold">ifood</span>
      <span className="font-medium">Pago</span>
    </span>
  )
}

function Screen({ children }) {
  return (
    <div className="fixed inset-0 z-40 overflow-y-auto bg-white">
      <div className="max-w-[440px] mx-auto min-h-screen bg-white relative flex flex-col">{children}</div>
    </div>
  )
}

function Header({ title, onBack }) {
  return (
    <header className="sticky top-0 z-10 flex items-center gap-3 h-14 px-4 bg-white border-b border-neutral-100">
      <button onClick={onBack} aria-label="Voltar" className="text-neutral-900 active:scale-90 transition-transform">
        <ChevronLeft size={22} />
      </button>
      <span className="font-brand font-medium text-[14px] leading-none text-neutral-900">{title}</span>
    </header>
  )
}

function Loader({ text, secure }) {
  return (
    <Screen>
      <div className="flex-1 flex flex-col items-center justify-center gap-7 px-8">
        <div className="relative w-32 h-32 flex items-center justify-center">
          <span className="absolute inset-0 rounded-full border border-primary/20 animate-ping" style={{ animationDuration: '1.8s' }} />
          <span className="absolute inset-5 rounded-full border border-primary/30 animate-ping" style={{ animationDuration: '1.8s', animationDelay: '0.4s' }} />
          <span className="w-14 h-14 rounded-full border-[5px] border-primary" />
        </div>
        <p className="font-brand font-bold text-[16px] leading-snug text-neutral-900 text-center">{text}</p>
      </div>
      {secure && (
        <div className="border-t border-neutral-100 py-5 flex flex-col items-center gap-2">
          <IfoodPagoLogo className="text-[18px]" />
          <p className="font-brand text-[12px] text-neutral-700">Este ambiente é seguro e criptografado pelo iFood Pago</p>
        </div>
      )}
    </Screen>
  )
}

// ——— Validação de segurança (OTP) ———
function OtpStep({ phone, onBack, onValid }) {
  const [code, setCode] = useState('')
  const [error, setError] = useState(false)
  const [smsToast, setSmsToast] = useState(false)
  const inputRef = useRef(null)

  useEffect(() => {
    if (code.length !== 6) return
    const t = setTimeout(() => {
      if (code === WRONG_CODE) setError(true)
      else onValid()
    }, 350)
    return () => clearTimeout(t)
  }, [code])

  useEffect(() => {
    if (!smsToast) return
    const t = setTimeout(() => setSmsToast(false), 2600)
    return () => clearTimeout(t)
  }, [smsToast])

  const change = (v) => { setError(false); setCode(onlyDigits(v).slice(0, 6)) }
  const active = Math.min(code.length, 5)

  return (
    <Screen>
      <Header title="Validação de segurança" onBack={onBack} />
      {(error || smsToast) && (
        <div className="sticky top-14 z-10 flex items-center gap-3 bg-neutral-900 text-white px-4 py-3 animate-toast-in">
          <XCircle size={20} className="shrink-0" />
          <span className="flex-1 font-brand font-semibold text-[13px]">
            {error ? 'Não é este o código, tente novamente' : 'Enviamos um novo código por SMS'}
          </span>
          <button onClick={() => { setError(false); setSmsToast(false) }} aria-label="Fechar"><X size={18} /></button>
        </div>
      )}
      <div className="px-4 pt-8 flex flex-col items-center">
        <h1 className="text-center font-brand font-bold text-[18px] leading-snug text-neutral-900 max-w-[290px]">
          Insira o código de 6 dígitos que enviamos via WhatsApp
        </h1>
        <div className="mt-6 rounded-xl bg-neutral-100 px-8 py-4 text-center">
          <p className="font-brand text-[12px] text-neutral-700">Enviamos para o seu número:</p>
          <p className="mt-1.5 font-brand font-bold text-[12px] text-neutral-900">{formatPhoneBR(phone) || '(99) 9 9999-9999'}</p>
        </div>
        <p className="mt-3 flex items-center gap-1 font-brand text-[11px] text-neutral-700">
          <Clock size={11} /> O código é enviado pelo número oficial do Anota AI
        </p>

        <label className="relative mt-8 w-full grid grid-cols-6 gap-2 cursor-text" onClick={() => inputRef.current?.focus()}>
          <input
            ref={inputRef}
            value={code}
            onChange={(e) => change(e.target.value)}
            inputMode="numeric"
            autoComplete="one-time-code"
            autoFocus
            aria-label="Código de 6 dígitos"
            className="absolute inset-0 opacity-0"
          />
          {Array.from({ length: 6 }).map((_, i) => (
            <span
              key={i}
              className={`h-[52px] rounded-lg border flex items-center justify-center font-brand text-[16px] transition-colors ${
                error || i === active ? 'border-primary' : 'border-neutral-300'
              } ${code[i] ? 'text-neutral-900' : 'text-neutral-300'}`}
            >
              {code[i] ?? '0'}
            </span>
          ))}
        </label>

        <p className="mt-6 flex items-center gap-1.5 font-brand text-[12px] text-neutral-900">
          <MessageSquareWarning size={14} /> Não recebeu? Envie por SMS!
        </p>
        <button onClick={() => { setCode(''); setError(false); setSmsToast(true) }} className="mt-6 font-brand font-bold text-[14px] text-primary active:opacity-70">
          Enviar por SMS
        </button>
      </div>
    </Screen>
  )
}

// ——— Cadastro do cartão ———
function FormField({ label, value, onChange, onBlur, placeholder, max, error, hint, inputMode = 'numeric', uppercase }) {
  return (
    <div className="flex flex-col">
      <label className="font-brand font-bold text-[13px] text-neutral-900 mb-2">{label}</label>
      <input
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        placeholder={placeholder}
        inputMode={inputMode}
        className={`h-[51px] w-full px-4 rounded-lg border bg-white font-brand text-[14px] text-neutral-900 placeholder:text-neutral-700 outline-none transition-colors ${
          error ? 'border-primary' : 'border-neutral-300 focus:border-neutral-900'
        } ${uppercase ? 'uppercase' : ''}`}
      />
      <div className="mt-1.5 flex justify-between gap-2 font-brand text-[11px]">
        <span className={error ? 'text-primary' : 'text-neutral-700'}>{error || hint || ''}</span>
        {max && <span className={error ? 'text-primary' : 'text-neutral-700'}>{value.replace(/\D/g, '').length}/{max}</span>}
      </div>
    </div>
  )
}

function CardForm({ initial, numberError, onBack, onSubmit }) {
  const [num, setNum] = useState(initial?.num || '')
  const [name, setName] = useState(initial?.name || '')
  const [exp, setExp] = useState(initial?.exp || '')
  const [cvv, setCvv] = useState(initial?.cvv || '')
  const [cpf, setCpf] = useState(initial?.cpf || '')
  const [touched, setTouched] = useState(numberError ? { num: true } : {})
  const [secureOpen, setSecureOpen] = useState(false)
  const [numServerError, setNumServerError] = useState(numberError)

  const touch = (k) => setTouched((t) => ({ ...t, [k]: true }))

  const expSt = expiryStatus(exp)
  const errors = {
    num: numServerError ? 'Número do cartão inválido.' : num.length > 0 && num.length < 16 ? 'Número do cartão incompleto' : null,
    name: name && !isValidName(name) ? 'Nome do titular está incorreto' : null,
    exp: exp && expSt === 'expired' ? 'Data expirada' : exp && expSt === 'invalid' ? 'Data inválida' : null,
    cvv: cvv && cvv.length < 3 ? 'Código incorreto' : null,
    cpf: cpf.length === 11 && !isValidCPF(cpf) ? 'O CPF do titular está incorreto' : cpf && cpf.length < 11 ? 'CPF incompleto' : null,
  }
  const shown = (k) => (touched[k] ? errors[k] : null)
  const complete = num.length === 16 && name.trim() && exp.length === 4 && cvv.length === 3 && cpf.length === 11
  const valid = complete && !Object.values(errors).some(Boolean)

  const submit = () => {
    if (!valid) { setTouched({ num: true, name: true, exp: true, cvv: true, cpf: true }); return }
    onSubmit({ num, name: name.trim().toUpperCase(), exp, cvv, cpf })
  }

  return (
    <Screen>
      <Header title="Cadastro do cartão" onBack={onBack} />
      <button onClick={() => setSecureOpen(true)} className="flex items-center justify-between gap-2 px-4 py-2.5 bg-neutral-100 text-left">
        <span className="flex items-center gap-2 font-brand text-[12px] text-neutral-700">
          <Lock size={14} /> Ambiente seguro e criptografado
        </span>
        <IfoodPagoLogo className="text-[13px]" />
      </button>

      <div className="flex-1 px-4 pt-6 pb-32">
        <h1 className="font-brand font-bold text-[16px] text-neutral-900">Dados do cartão</h1>
        <p className="mt-1 font-brand text-[12px] text-neutral-700">Todas as informações do cartão estão escritas no cartão físico</p>

        <div className="mt-6 rounded-xl border border-neutral-300 p-4 flex flex-col gap-3">
          <p className="font-brand font-bold text-[12px] text-[#1F6FC7]">*Informações obrigatórios</p>
          <FormField
            label="Nº do cartão *" placeholder="0000 0000 0000 0000" max={16}
            value={formatCardNumber(num)}
            onChange={(e) => { setNumServerError(false); setNum(onlyDigits(e.target.value).slice(0, 16)) }}
            onBlur={() => touch('num')} error={shown('num')}
          />
          <FormField
            label="Nome escrito no cartão *" placeholder="Nome e sobrenome" inputMode="text" uppercase
            value={name} onChange={(e) => setName(e.target.value.replace(/[^A-Za-zÀ-ÿ' ]/g, ''))}
            onBlur={() => touch('name')} error={shown('name')}
          />
          <div className="grid grid-cols-2 gap-4">
            <FormField
              label="Data de venci. *" placeholder="00/00" max={4}
              value={formatExpiry(exp)} onChange={(e) => setExp(onlyDigits(e.target.value).slice(0, 4))}
              onBlur={() => touch('exp')} error={shown('exp')}
            />
            <FormField
              label="Código de seg. *" placeholder="000" max={3}
              value={cvv} onChange={(e) => setCvv(onlyDigits(e.target.value).slice(0, 3))}
              onBlur={() => touch('cvv')} error={shown('cvv')}
            />
          </div>
          <FormField
            label="CPF *" placeholder="000.000.000-00" max={11} hint="CPF do(a) dono(a) do cartão"
            value={formatCPF(cpf)} onChange={(e) => setCpf(onlyDigits(e.target.value).slice(0, 11))}
            onBlur={() => touch('cpf')} error={shown('cpf')}
          />
        </div>
      </div>

      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[440px] bg-white border-t border-neutral-100 px-4 py-4">
        <button
          onClick={submit}
          className={`w-full h-12 rounded-lg font-brand font-extrabold text-[14px] transition-colors ${valid ? 'bg-primary text-white active:scale-[0.99]' : 'bg-neutral-300 text-neutral-700'}`}
        >
          Continuar
        </button>
      </div>

      <BottomSheet isOpen={secureOpen} onClose={() => setSecureOpen(false)}>
        <div className="px-5 pt-2 pb-5">
          <div className="flex items-center justify-between">
            <p className="font-brand font-bold text-[16px] text-neutral-900">Pagamento seguro</p>
            <IfoodPagoLogo className="text-[14px]" />
          </div>
          <p className="mt-3 font-brand text-[13px] leading-snug text-neutral-700">Seus dados estão protegidos em ambiente seguro e criptografado.</p>
          <p className="mt-2 font-brand text-[13px] leading-snug text-neutral-700">Em caso do restaurante precisar cancelar seu pedido, o reembolso é automático e garantido.</p>
          <button onClick={() => setSecureOpen(false)} className="mt-5 w-full h-12 rounded-lg bg-primary text-white font-brand font-bold text-[14px] active:scale-[0.99]">
            Ok, entendi
          </button>
        </div>
      </BottomSheet>
    </Screen>
  )
}

// Jornada do cartão de crédito (iFood Pago):
// OTP (só na primeira vez) → verificando → ambiente seguro → cadastro → integrando → volta ao checkout
export function CartaoCreditoFlow({ phone, needsOtp, onCancel, onPhoneVerified, onCardSaved }) {
  const [step, setStep] = useState(needsOtp ? 'otp' : 'entering')
  const [draft, setDraft] = useState(null)
  const [numberError, setNumberError] = useState(false)

  useEffect(() => {
    if (step === 'verifying') {
      const t = setTimeout(() => { onPhoneVerified(); setStep('entering') }, STEP_MS)
      return () => clearTimeout(t)
    }
    if (step === 'entering') {
      const t = setTimeout(() => setStep('form'), STEP_MS)
      return () => clearTimeout(t)
    }
    if (step === 'integrating') {
      const t = setTimeout(() => {
        // "Digitou o número do cartão corretamente?" — validado na integração
        if (!isValidCardNumber(draft.num)) { setNumberError(true); setStep('form'); return }
        onCardSaved({
          id: `card-${draft.num.slice(-4)}`,
          name: cardBrand(draft.num),
          desc: `**** ${draft.num.slice(-4)}`,
          holder: draft.name,
          iconKind: 'card',
          online: true,
          savedCard: true,
        })
      }, STEP_MS)
      return () => clearTimeout(t)
    }
  }, [step])

  if (step === 'otp') return <OtpStep phone={phone} onBack={onCancel} onValid={() => setStep('verifying')} />
  if (step === 'verifying') return <Loader text="Verificando sua identidade..." />
  if (step === 'entering') return <Loader text="Você está entrando em um ambiente seguro..." secure />
  if (step === 'integrating') return <Loader text="Integrando informações com o iFood Pago" secure />
  return (
    <CardForm
      key={numberError ? 'err' : 'ok'}
      initial={draft}
      numberError={numberError}
      onBack={onCancel}
      onSubmit={(d) => { setDraft(d); setNumberError(false); setStep('integrating') }}
    />
  )
}
