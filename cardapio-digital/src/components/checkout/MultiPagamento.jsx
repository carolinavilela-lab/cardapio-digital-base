import { useState } from 'react'
import { ChevronLeft, Check } from 'lucide-react'
import { BottomSheet } from '../molecules/BottomSheet'
import { cardBrands } from '../../data/checkout'
import { formatBRL } from '../../data/menu'
import { Trocar, Radio, Divider } from './CheckoutPieces'
import { partTitle, partDetail } from './multiPayment'

const MAX_SLOTS = 3
const EPS = 0.005

// Campo de valor em reais: guarda só os dígitos (centavos)
export function MoneyInput({ cents, onChange, disabled, highlight, autoFocus }) {
  const value = cents ? `R$ ${formatBRL(parseInt(cents, 10) / 100)}` : ''
  return (
    <input
      value={value}
      onChange={(e) => onChange(e.target.value.replace(/\D/g, '').replace(/^0+/, ''))}
      inputMode="numeric"
      placeholder="R$ 0,00"
      disabled={disabled}
      autoFocus={autoFocus}
      className={`w-full h-[51px] px-4 rounded-lg border bg-white font-brand text-[14px] text-neutral-900 placeholder:text-neutral-700 outline-none transition-colors focus:border-primary disabled:bg-neutral-100 ${highlight ? 'border-primary' : 'border-neutral-300'}`}
    />
  )
}

const toNum = (cents) => (cents ? parseInt(cents, 10) / 100 : 0)
const toCents = (n) => String(Math.round(n * 100))

function CheckBox({ checked, onChange, label }) {
  return (
    <button type="button" onClick={onChange} className="flex items-center gap-2 text-left">
      <span className={`w-6 h-6 rounded-md border flex items-center justify-center shrink-0 transition-colors ${checked ? 'bg-primary border-primary' : 'border-neutral-900'}`}>
        {checked && <Check size={14} strokeWidth={3} className="text-white" />}
      </span>
      <span className="font-brand font-bold text-[13px] text-neutral-900">{label}</span>
    </button>
  )
}

function ConfirmButton({ enabled, onClick }) {
  return (
    <button
      onClick={() => enabled && onClick()}
      disabled={!enabled}
      className={`w-full h-12 rounded-lg font-brand font-extrabold text-[14px] transition-colors ${enabled ? 'bg-primary text-white active:scale-[0.99]' : 'bg-neutral-300 text-neutral-700'}`}
    >
      Confirmar
    </button>
  )
}

function SheetHeader({ title, falta }) {
  return (
    <>
      <p className="font-brand font-bold text-[16px] text-neutral-900">{title}</p>
      <p className="font-brand text-[12px] text-neutral-700 mt-1">
        Falta pagar <b className="font-bold text-neutral-900">R$ {formatBRL(falta)}</b>
      </p>
    </>
  )
}

// Valor válido: maior que zero e até o que falta. No último pagamento, precisa fechar o total.
const valorOk = (v, falta, isLast) => v > 0 && v <= falta + EPS && (!isLast || Math.abs(v - falta) < EPS)

function DinheiroParcialSheet({ open, falta, isLast, onClose, onConfirm }) {
  const [valor, setValor] = useState(isLast ? toCents(falta) : '')
  const [troco, setTroco] = useState('')
  const [semTroco, setSemTroco] = useState(false)
  const v = toNum(valor)
  const t = toNum(troco)
  const enabled = valorOk(v, falta, isLast) && (semTroco || t > v)

  return (
    <BottomSheet isOpen={open} onClose={onClose}>
      <div className="px-5 pt-2 pb-5">
        <SheetHeader title="Dinheiro" falta={falta} />
        <label className="block font-brand font-bold text-[13px] text-neutral-900 mt-5 mb-2">Valor a ser pago*</label>
        <MoneyInput cents={valor} onChange={setValor} highlight={!valor} />
        <label className="block font-brand font-bold text-[13px] text-neutral-900 mt-4 mb-2">Troco para</label>
        <div className="grid grid-cols-2 gap-3 items-center">
          <MoneyInput cents={semTroco ? '' : troco} onChange={setTroco} disabled={semTroco} highlight={!!valor && !troco && !semTroco} />
          <span className="pl-3"><CheckBox checked={semTroco} onChange={() => setSemTroco((s) => !s)} label="Sem troco" /></span>
        </div>
        {!semTroco && troco && t <= v && (
          <p className="font-brand text-[12px] text-primary mt-2">O troco precisa ser para um valor maior que R$ {formatBRL(v)}</p>
        )}
        <div className="mt-5">
          <ConfirmButton enabled={enabled} onClick={() => onConfirm({ method: 'dinheiro', valor: v, troco: semTroco ? null : t })} />
        </div>
      </div>
    </BottomSheet>
  )
}

function CartaoParcialSheet({ open, falta, isLast, onClose, onConfirm }) {
  const [valor, setValor] = useState(isLast ? toCents(falta) : '')
  const [brand, setBrand] = useState(null)
  const v = toNum(valor)
  const enabled = valorOk(v, falta, isLast) && !!brand

  return (
    <BottomSheet isOpen={open} onClose={onClose} maxHeight="92vh">
      <div className="px-5 pt-2 pb-4 shadow-[0_8px_12px_-10px_rgba(0,0,0,0.15)]">
        <SheetHeader title="Cartão" falta={falta} />
        <label className="block font-brand font-bold text-[13px] text-neutral-900 mt-5 mb-2">Valor a ser pago*</label>
        <MoneyInput cents={valor} onChange={setValor} highlight={!valor} />
      </div>
      <p className="px-5 pt-5 pb-3 font-brand font-bold text-[15px] text-neutral-900">Escolha a bandeira:</p>
      {cardBrands.map((b) => (
        <button key={b} onClick={() => setBrand(b)} className="w-full flex items-center justify-between px-5 py-3 border-t border-neutral-100 text-left">
          <span className="font-brand font-semibold text-[13px] text-neutral-900">{b}</span>
          <Radio selected={brand === b} />
        </button>
      ))}
      <div className="px-5 py-4 border-t border-neutral-100">
        <ConfirmButton enabled={enabled} onClick={() => onConfirm({ method: 'cartao', valor: v, brand })} />
      </div>
    </BottomSheet>
  )
}

// Tela "Usar mais de um pagamento": até 3 formas (dinheiro ou cartão) que somam o total
export function MultiPagamento({ total, initialParts = [], onBack, onFinish }) {
  const [parts, setParts] = useState(initialParts)
  const [sheet, setSheet] = useState(null) // 'dinheiro' | 'cartao'

  const paid = parts.reduce((s, p) => s + p.valor, 0)
  const falta = Math.max(0, Math.round((total - paid) * 100) / 100)
  const complete = falta < EPS
  const activeIndex = parts.length
  const isLast = activeIndex === MAX_SLOTS - 1

  const confirmPart = (part) => {
    setParts((ps) => [...ps, part])
    setSheet(null)
  }

  return (
    <div className="fixed inset-0 z-40 overflow-y-auto">
      <div className="max-w-[440px] mx-auto bg-neutral-100 min-h-screen relative">
        <header className="sticky top-0 z-10 flex items-center gap-3 h-14 px-4 bg-white">
          <button onClick={onBack} aria-label="Voltar" className="text-neutral-900 active:scale-90 transition-transform">
            <ChevronLeft size={22} />
          </button>
          <span className="font-brand font-medium text-[14px] leading-none text-neutral-900">Usar mais de um pagamento</span>
        </header>

        <div className="flex flex-col gap-3 py-4 pb-48">
          {Array.from({ length: MAX_SLOTS }).map((_, i) => {
            const label = `${i + 1}º pagamento`
            const part = parts[i]
            if (part) {
              return (
                <div key={i} className="bg-white rounded-[16px] mx-2">
                  <p className="px-4 pt-4 pb-3 font-brand font-medium text-[12px] leading-none text-neutral-700">{label}</p>
                  <Divider />
                  <div className="flex items-center gap-3 px-4 py-5">
                    <div className="flex-1 min-w-0">
                      <p className="font-brand font-semibold text-[14px] leading-tight text-neutral-900">
                        {partTitle(part)} - R$ {formatBRL(part.valor)}
                      </p>
                      <p className="font-brand text-[12px] leading-tight text-neutral-700 mt-1.5">{partDetail(part)}</p>
                    </div>
                    <Trocar onClick={() => setParts((ps) => ps.slice(0, i))} />
                  </div>
                </div>
              )
            }
            if (complete) return null
            if (i === activeIndex) {
              return (
                <div key={i} className="mx-2 rounded-[16px] border-2 border-primary bg-white overflow-hidden">
                  <h3 className="bg-primary px-4 py-3 font-brand font-bold text-[14px] leading-none text-white">{label}</h3>
                  {[['dinheiro', 'Dinheiro'], ['cartao', 'Cartão']].map(([id, name], j) => (
                    <div key={id}>
                      {j > 0 && <Divider />}
                      <button onClick={() => setSheet(id)} className="w-full flex items-center justify-between px-4 py-4 text-left">
                        <span className="font-brand text-[14px] text-neutral-900">{name}</span>
                        <Radio selected={false} />
                      </button>
                    </div>
                  ))}
                </div>
              )
            }
            return (
              <div key={i} className="bg-white/60 rounded-[16px] mx-2">
                <p className="px-4 pt-4 pb-3 font-brand font-medium text-[12px] leading-none text-neutral-700">{label}</p>
                <Divider />
                <p className="px-4 py-6 text-center font-brand text-[12px] text-neutral-700">Finalize o pagamento anterior para continuar</p>
              </div>
            )
          })}
        </div>

        <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[440px] z-10 bg-white border-t border-neutral-100">
          <div className="flex items-end justify-between px-4 py-3">
            <div>
              <p className="font-brand text-[12px] text-neutral-700">Total</p>
              <p className="font-brand font-bold text-[16px] text-neutral-900">R$ {formatBRL(total)}</p>
            </div>
            <div className="text-right">
              <p className="font-brand text-[12px] text-neutral-700">Falta</p>
              <p className="font-brand font-bold text-[16px] text-neutral-900">R$ {formatBRL(falta)}</p>
            </div>
          </div>
          <div className="px-4 pb-4 pt-2 border-t border-neutral-100">
            <button
              onClick={() => complete && onFinish(parts)}
              disabled={!complete}
              className={`w-full p-4 rounded-lg font-brand font-extrabold text-[14px] transition-colors ${complete ? 'bg-primary text-white active:scale-[0.99]' : 'bg-neutral-300 text-neutral-700'}`}
            >
              Finalizar
            </button>
          </div>
        </div>

        {sheet === 'dinheiro' && (
          <DinheiroParcialSheet open falta={falta} isLast={isLast} onClose={() => setSheet(null)} onConfirm={confirmPart} />
        )}
        {sheet === 'cartao' && (
          <CartaoParcialSheet open falta={falta} isLast={isLast} onClose={() => setSheet(null)} onConfirm={confirmPart} />
        )}
      </div>
    </div>
  )
}
