import { useState, useEffect } from 'react'
import { Home, Store, UtensilsCrossed, Zap, HelpCircle, ShoppingBag, Shield, ChevronRight } from 'lucide-react'
import { onlinePayments, formatBRL } from '../../data/menu'
import { BottomSheet } from '../molecules/BottomSheet'

export const ICONS = { home: Home, store: Store, utensils: UtensilsCrossed }
export const PIX_OPT = onlinePayments.find((p) => p.id === 'pix')

export function Trocar({ onClick }) {
  return (
    <button onClick={onClick} className="shrink-0 px-1 py-2 font-brand font-bold text-[14px] leading-none text-primary active:opacity-70 transition-opacity">
      Trocar
    </button>
  )
}

export function Radio({ selected }) {
  return (
    <span className={`w-6 h-6 rounded-full border flex items-center justify-center shrink-0 transition-colors ${selected ? 'border-primary' : 'border-neutral-900'}`}>
      {selected && <span className="w-3 h-3 rounded-full bg-primary" />}
    </span>
  )
}

// Card branco de etapa (ou de conteúdo simples)
export function Box({ children, className = '', boxRef, shake }) {
  return (
    <div ref={boxRef} className={`bg-white rounded-[16px] mx-2 ${shake ? 'animate-shake' : ''} ${className}`}>
      {children}
    </div>
  )
}

// Etapa ativa: borda e header vermelhos
export function ActiveBox({ title, children, boxRef, shake }) {
  return (
    <div
      ref={boxRef}
      className={`mx-2 rounded-[16px] border-2 border-primary bg-white overflow-hidden ${shake ? 'animate-shake' : ''}`}
    >
      <h3 className="bg-primary px-4 py-3 font-brand font-bold text-[14px] leading-none text-white">{title}</h3>
      {children}
    </div>
  )
}

// Etapa concluída: rótulo em cinza + conteúdo
export function DoneBox({ label, children, boxRef }) {
  return (
    <Box boxRef={boxRef}>
      <p className="px-4 pt-4 pb-3 font-brand font-medium text-[12px] leading-none text-neutral-700">{label}</p>
      <Divider />
      {children}
    </Box>
  )
}

export function BoxTitle({ children }) {
  return <h3 className="px-4 pt-4 pb-3 font-brand font-bold text-[14px] text-neutral-900">{children}</h3>
}

export function Divider() {
  return <div className="h-px bg-neutral-100" />
}

export function Row({ label, value, valueClass = 'text-neutral-700' }) {
  return (
    <div className="flex items-center justify-between">
      <span className="font-brand text-[12px] text-neutral-700">{label}</span>
      <span className={`font-brand text-[12px] ${valueClass}`}>{value}</span>
    </div>
  )
}

export function DeliveryRow({ opt, onSelect, onDelete }) {
  const Icon = ICONS[opt.icon] || Home
  return (
    <button onClick={onSelect} className="w-full flex items-center gap-3 px-4 py-4 text-left">
      <Icon size={18} className="text-primary shrink-0 self-start mt-0.5" />
      <div className="flex-1 min-w-0">
        <p className="font-brand font-semibold text-[13px] leading-tight text-neutral-900">{opt.title}</p>
        {opt.subtitle && (
          <p className={`font-brand text-[12px] leading-tight mt-1 ${opt.subtitleGreen ? 'text-success font-bold' : 'text-neutral-700'}`}>
            {opt.subtitle}
          </p>
        )}
        {opt.kind === 'address' && onDelete && (
          <span
            role="button"
            tabIndex={0}
            onClick={(e) => { e.stopPropagation(); onDelete() }}
            className="inline-block font-brand font-semibold text-[12px] text-neutral-900 mt-2 cursor-pointer"
          >
            Excluir
          </span>
        )}
      </div>
      <Radio selected={false} />
    </button>
  )
}

export function PagueAgoraBand() {
  return (
    <div className="flex items-center justify-between bg-neutral-100 px-4 py-2.5">
      <div>
        <p className="font-brand font-medium text-[14px] leading-tight text-neutral-900">Pague agora</p>
        <p className="font-brand text-[10px] leading-tight text-neutral-700 mt-0.5">Pague online para agilizar a entrega</p>
      </div>
      <span className="shrink-0 bg-success text-white font-brand font-semibold text-[10px] leading-none px-1.5 py-1 rounded">Mais rápido</span>
    </div>
  )
}

// Ícone genérico de cartão (sem asset de marca)
function CardIcon() {
  return (
    <svg width="28" height="20" viewBox="0 0 28 20" aria-hidden="true">
      <rect x="0.5" y="0.5" width="27" height="19" rx="3" fill="#2F9BEF" />
      <rect x="0.5" y="4.5" width="27" height="3.5" fill="#1B4F7A" />
      <rect x="3.5" y="12" width="9" height="2.5" rx="1" fill="#FFFFFF" opacity="0.85" />
    </svg>
  )
}

// Cartão cinza com "+" vermelho (adicionar novo cartão)
function CardAddIcon() {
  return (
    <svg width="30" height="24" viewBox="0 0 30 24" aria-hidden="true">
      <rect x="0.5" y="0.5" width="25" height="17" rx="3" fill="#7A7A7A" />
      <rect x="0.5" y="3.5" width="25" height="3" fill="#2A2A2A" />
      <rect x="3" y="10" width="9" height="2.2" rx="1" fill="#FFFFFF" opacity="0.85" />
      <circle cx="23" cy="17" r="6.2" fill="#D1102D" stroke="#FFFFFF" strokeWidth="1.4" />
      <path d="M23 14v6M20 17h6" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

export function PaymentIcon({ opt }) {
  if (opt.iconKind === 'cardAdd') return <span className="w-8 h-8 flex items-center justify-center shrink-0"><CardAddIcon /></span>
  if (opt.iconKind === 'card') return <span className="w-8 h-8 flex items-center justify-center shrink-0"><CardIcon /></span>
  if (!opt.icon) return null
  return <img src={opt.icon} alt="" className="w-8 h-8 rounded object-contain shrink-0" />
}

export function FastTag() {
  return (
    <span className="inline-flex items-center gap-1 mt-2 bg-pix-light/60 rounded px-1.5 py-1 font-brand font-medium text-[10px] leading-none text-neutral-900">
      <Zap size={10} className="fill-neutral-900 text-neutral-900" /> Entrega mais rápida
    </span>
  )
}

export function PaymentRow({ opt, onSelect, tall }) {
  return (
    <button onClick={onSelect} className={`w-full flex items-center gap-3 px-4 text-left ${tall ? 'min-h-[100px] py-4' : 'py-4'}`}>
      <span className="self-start mt-0.5"><PaymentIcon opt={opt} /></span>
      <div className="flex-1 min-w-0">
        <p className="font-brand font-semibold text-[14px] leading-tight text-neutral-900">{opt.name}</p>
        {opt.desc && <p className="font-brand text-[12px] leading-tight text-neutral-700 mt-1.5">{opt.desc}</p>}
        {opt.fast && <FastTag />}
      </div>
      {opt.chevron ? <ChevronRight size={22} className="text-neutral-900 shrink-0" /> : <Radio selected={false} />}
    </button>
  )
}

export function Totals({ subtotal, where, deliveryFee, conv, discount, discountLabel, total, compact }) {
  return (
    <>
      <Row label="Subtotal" value={`R$ ${formatBRL(subtotal)}`} />
      {where && (
        <Row
          label="Entrega"
          value={deliveryFee > 0 ? `R$ ${formatBRL(deliveryFee)}` : 'Grátis'}
          valueClass={deliveryFee > 0 ? 'text-neutral-700' : 'text-success font-bold'}
        />
      )}
      {conv > 0 && (
        <Row
          label={<span className="inline-flex items-center gap-1">Taxa de conveniência <HelpCircle size={14} className="text-neutral-700" /></span>}
          value={`R$ ${formatBRL(conv)}`}
        />
      )}
      {!compact && discount > 0 && (
        <Row label={discountLabel} value={`- R$ ${formatBRL(discount)}`} valueClass="text-success font-semibold" />
      )}
      <div className="flex items-center justify-between pt-0.5">
        <span className="font-brand font-bold text-[16px] text-neutral-900">Total</span>
        <span className="font-brand font-bold text-[16px] text-neutral-900">R$ {formatBRL(total)}</span>
      </div>
    </>
  )
}

export function DinheiroSheet({ open, onClose, total, onSemTroco, onConfirm, onPix }) {
  const [troco, setTroco] = useState('')
  useEffect(() => { if (open) setTroco('') }, [open])

  const trocoNum = parseInt(troco || '0', 10) / 100
  const trocoDisplay = troco ? `R$ ${formatBRL(trocoNum)}` : ''
  // O valor em dinheiro precisa ser maior que o total para gerar troco
  const canConfirm = trocoNum > total

  return (
    <BottomSheet isOpen={open} onClose={onClose}>
      <div className="px-5 pt-2 pb-2">
        <p className="font-brand font-bold text-[16px] text-neutral-900">Precisa de troco?</p>
        <p className="font-brand text-[13px] text-neutral-700 mt-1">Seu pedido fechou em R$ {formatBRL(total)}</p>

        <label className="block font-brand font-bold text-[13px] text-neutral-900 mt-4 mb-2">Valor a ser pago*</label>
        <input
          value={trocoDisplay}
          onChange={(e) => setTroco(e.target.value.replace(/\D/g, ''))}
          inputMode="numeric"
          placeholder="R$ 0,00"
          className="w-full h-[51px] px-4 rounded-lg border border-primary font-brand text-[14px] text-neutral-900 placeholder:text-neutral-700 outline-none focus:border-primary transition-colors"
        />

        <div className="flex flex-col gap-2 mt-4">
          <button onClick={onSemTroco} className="w-full h-12 rounded-lg border border-primary text-primary font-brand font-extrabold text-[14px] active:scale-[0.99] transition-transform">
            Não preciso de troco
          </button>
          <button
            onClick={() => canConfirm && onConfirm(`Troco para ${trocoDisplay}`)}
            disabled={!canConfirm}
            className={`w-full h-12 rounded-lg font-brand font-extrabold text-[14px] transition-colors ${canConfirm ? 'bg-primary text-white active:scale-[0.99]' : 'bg-neutral-300 text-neutral-700'}`}
          >
            Confirmar
          </button>
        </div>

        <div className="mt-4 rounded-xl bg-pix-light p-3">
          <div className="flex items-center justify-center gap-2 mb-3">
            <img src="/icons/pix.svg" alt="" className="w-6 h-6" />
            <span className="font-brand text-[12px] text-neutral-900">Pague online e agilize sua entrega</span>
          </div>
          <button onClick={onPix} className="w-full h-12 rounded-lg border border-pix bg-white/40 text-pix font-brand font-extrabold text-[14px] active:scale-[0.99] transition-transform">
            Pagar com Pix
          </button>
        </div>
      </div>
    </BottomSheet>
  )
}

export function MotivosPagarAgora({ open, onClose, onPayNow, onDismiss }) {
  return (
    <BottomSheet isOpen={open} onClose={onClose}>
      <div className="px-4 pt-2">
        <img src="/img/motivos-pagar.png" alt="" className="w-full h-44 object-contain" />
      </div>
      <div className="px-5 pt-4">
        <p className="font-brand font-bold text-[16px] text-neutral-900">Motivos para pagar agora</p>
        <div className="flex flex-col gap-3 mt-4">
          {[
            [ShoppingBag, 'Rapidez no momento da entrega'],
            [Zap, 'Agilidade com seu atendimento'],
            [Shield, 'Mais segurança e proteção na transação'],
          ].map(([Ic, txt]) => (
            <div key={txt} className="flex items-center gap-3">
              <Ic size={18} className="text-primary shrink-0" />
              <span className="font-brand text-[14px] text-neutral-900">{txt}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="px-5 pt-5 pb-2 flex flex-col gap-2">
        <button onClick={onPayNow} className="w-full h-12 rounded-lg bg-primary text-white font-brand font-extrabold text-[14px] active:scale-[0.99] transition-transform">
          Pagar agora
        </button>
        <button onClick={onDismiss} className="w-full h-12 rounded-lg text-primary font-brand font-extrabold text-[14px] active:scale-[0.99] transition-transform">
          Ok, entendi
        </button>
      </div>
    </BottomSheet>
  )
}
