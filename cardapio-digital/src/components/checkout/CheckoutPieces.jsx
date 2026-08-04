import { Fragment, useState, useEffect } from 'react'
import { Home, Store, UtensilsCrossed, ChevronDown, ChevronUp, DollarSign, Zap, HelpCircle, ShoppingBag, Shield } from 'lucide-react'
import { onlinePayments, onDeliveryPayments, formatBRL, CONVENIENCE_FEE, CASHBACK_BALANCE } from '../../data/menu'
import { BottomSheet } from '../molecules/BottomSheet'

export const ICONS = { home: Home, store: Store, utensils: UtensilsCrossed }
export const PIX_OPT = onlinePayments.find((p) => p.id === 'pix')

export function Trocar({ onClick }) {
  return (
    <button onClick={onClick} className="shrink-0 border-2 border-primary text-primary rounded-lg px-4 py-2 font-brand font-bold text-[13px] active:scale-95 transition-transform">
      Trocar
    </button>
  )
}

export function Radio({ selected }) {
  return (
    <span className={`w-6 h-6 rounded-full border flex items-center justify-center shrink-0 transition-colors ${selected ? 'border-primary' : 'border-neutral-700'}`}>
      {selected && <span className="w-3 h-3 rounded-full bg-primary" />}
    </span>
  )
}

export function Box({ children, className = '', boxRef, shake }) {
  return (
    <div ref={boxRef} className={`bg-white rounded-[24px] mx-2 ${shake ? 'animate-shake' : ''} ${className}`}>
      {children}
    </div>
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
      <span className="font-brand text-[13px] text-neutral-700">{label}</span>
      <span className={`font-brand text-[13px] ${valueClass}`}>{value}</span>
    </div>
  )
}

export function DeliveryRow({ opt, onSelect, onDelete }) {
  const Icon = ICONS[opt.icon] || Home
  return (
    <button onClick={onSelect} className="w-full flex items-center gap-2 px-4 py-3 text-left">
      <Icon size={16} className="text-primary shrink-0" />
      <div className="flex-1 min-w-0">
        <p className="font-brand font-semibold text-[12px] leading-tight text-neutral-900">{opt.title}</p>
        {opt.subtitle && (
          <p className={`font-brand text-[11px] leading-tight mt-0.5 ${opt.subtitleGreen ? 'text-success font-bold' : 'text-neutral-700 font-medium'}`}>
            {opt.subtitle}
          </p>
        )}
        {opt.kind === 'address' && onDelete && (
          <span
            role="button"
            tabIndex={0}
            onClick={(e) => { e.stopPropagation(); onDelete() }}
            className="inline-block font-brand text-[11px] text-neutral-700 underline mt-1 cursor-pointer"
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
    <div className="flex items-center justify-between bg-neutral-100 px-4 py-3">
      <div>
        <p className="font-brand font-bold text-[14px] leading-tight text-neutral-900">Pague agora</p>
        <p className="font-brand text-[12px] leading-tight text-neutral-700 mt-0.5">Pague online para agilizar a entrega</p>
      </div>
      <span className="shrink-0 bg-success text-white font-brand font-bold text-[12px] leading-none px-3 py-2 rounded-lg">Mais rápido</span>
    </div>
  )
}

export function PaymentRow({ opt, onSelect, tall }) {
  return (
    <button onClick={onSelect} className={`w-full flex items-center gap-3 px-4 text-left ${tall ? 'h-[100px]' : 'py-4'}`}>
      {opt.icon && <img src={opt.icon} alt="" className="w-8 h-8 rounded object-contain shrink-0" />}
      <div className="flex-1 min-w-0">
        <p className="font-brand font-semibold text-[14px] leading-tight text-neutral-900">{opt.name}</p>
        {opt.desc && <p className="font-brand text-[12px] leading-tight text-neutral-700 mt-0.5">{opt.desc}</p>}
        {opt.fast && (
          <span className="inline-flex items-center gap-1.5 mt-2 bg-pix-light rounded-lg px-2.5 py-1.5 font-brand font-medium text-[12px] leading-none text-neutral-900">
            <Zap size={13} className="fill-pix text-pix" /> Entrega mais rápida
          </span>
        )}
      </div>
      <Radio selected={false} />
    </button>
  )
}

export function Totals({ subtotal, where, deliveryFee, conv, useCashback, cashbackDiscount, cashbackEarn, total, compact }) {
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
      {!compact && useCashback && cashbackDiscount > 0 && (
        <Row label="Desconto cashback" value={`- R$ ${formatBRL(cashbackDiscount)}`} valueClass="text-success" />
      )}
      <div className="flex items-center justify-between pt-1">
        <span className="font-brand font-bold text-[16px] text-neutral-900">Total</span>
        <span className="font-brand font-bold text-[16px] text-neutral-900">R$ {formatBRL(total)}</span>
      </div>
      {!compact && !useCashback && (
        <div className="flex items-center gap-1.5 pt-0.5">
          <span className="w-4 h-4 rounded-full bg-cashback flex items-center justify-center shrink-0">
            <DollarSign size={10} className="text-white" />
          </span>
          <span className="font-brand text-[12px] text-neutral-700">Você vai receber de cashback</span>
          <span className="ml-auto font-brand font-bold text-[13px] text-cashback">R$ {formatBRL(cashbackEarn)}</span>
        </div>
      )}
    </>
  )
}

export function DinheiroSheet({ open, onClose, total, onSemTroco, onConfirm, onPix }) {
  const [troco, setTroco] = useState('')
  useEffect(() => { if (open) setTroco('') }, [open])

  const trocoNum = parseInt(troco || '0', 10) / 100
  const trocoDisplay = troco ? `R$ ${formatBRL(trocoNum)}` : ''
  const canConfirm = trocoNum > 0

  return (
    <BottomSheet isOpen={open} onClose={onClose}>
      <div className="px-5 pt-2 pb-2">
        <p className="font-brand font-bold text-[16px] text-neutral-900">Precisa de troco?</p>
        <p className="font-brand text-[13px] text-neutral-700 mt-1">Seu pedido fechou em R$ {formatBRL(total)}</p>

        <label className="block font-brand text-[13px] text-neutral-900 mt-4 mb-2">Troco para (opcional)</label>
        <input
          value={trocoDisplay}
          onChange={(e) => setTroco(e.target.value.replace(/\D/g, ''))}
          inputMode="numeric"
          placeholder="R$ 0,00"
          className="w-full h-14 px-4 rounded-lg border border-neutral-300 font-brand text-[16px] text-neutral-900 placeholder:text-neutral-700 outline-none focus:border-primary transition-colors"
        />

        <div className="flex flex-col gap-2 mt-4">
          <button onClick={onSemTroco} className="w-full h-12 rounded-lg border-2 border-primary text-primary font-brand font-extrabold text-[14px] active:scale-[0.99] transition-transform">
            Não preciso de troco
          </button>
          <button
            onClick={() => canConfirm && onConfirm(`Troco para ${trocoDisplay}`)}
            disabled={!canConfirm}
            className={`w-full h-12 rounded-lg font-brand font-extrabold text-[14px] transition-colors ${canConfirm ? 'bg-primary text-white active:scale-[0.99]' : 'bg-neutral-100 text-neutral-700'}`}
          >
            Confirmar
          </button>
        </div>

        <div className="mt-4 rounded-xl bg-pix-light p-3">
          <div className="flex items-center gap-2 mb-2">
            <img src="/icons/pix.svg" alt="" className="w-6 h-6" />
            <span className="font-brand font-semibold text-[13px] text-neutral-900">Pague online e agilize sua entrega</span>
          </div>
          <button onClick={onPix} className="w-full h-11 rounded-lg border-2 border-pix text-pix font-brand font-extrabold text-[14px] active:scale-[0.99] transition-transform">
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
