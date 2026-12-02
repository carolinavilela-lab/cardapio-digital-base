import { useState } from 'react'
import { Check, Info, Trash2 } from 'lucide-react'
import { cartCoupons } from '../../data/cupons'
import { CouponCard } from './CouponCard'

// Texto e regras do cupom exibidos na modal "Detalhes do cupom"
function couponDetails(c) {
  if (c.variant === 'cashback') {
    return {
      text: `O cashback te dá um desconto de R$ ${c.value} no pedido.`,
      rules: [`R$ ${c.value} de desconto no pedido`, 'Usa o saldo de cashback disponível', 'Não acumula com outros cupons'],
    }
  }
  if (c.variant === 'code') {
    return {
      text: 'O cupom do código informado será aplicado aos itens do pedido.',
      rules: ['Desconto conforme o código informado', 'Uso limitado a 1 por cliente', 'Não acumula com outros cupons'],
    }
  }
  return {
    text: `Este cupom te dá um desconto de R$ ${c.value} em itens${c.label ? `, válido ${c.label}` : ''}.`,
    rules: [`R$ ${c.value} de desconto nos itens`, ...(c.label ? [`Válido ${c.label}`] : []), 'Uso limitado a 1 por cliente'],
  }
}

function CouponValidated({ onInfo, onRemove }) {
  return (
    <div className="mx-2 flex items-center gap-3 bg-white rounded-[16px] pl-3 pr-4 py-3">
      <span className="w-12 h-12 rounded-full bg-success/40 flex items-center justify-center shrink-0">
        <Check size={22} strokeWidth={2} className="text-neutral-900" />
      </span>
      <div className="flex-1 min-w-0">
        <p className="font-brand font-bold text-[13px] leading-tight text-neutral-900">Cupom validado!</p>
        <button onClick={onInfo} className="flex items-center gap-1.5 font-brand text-[13px] leading-tight text-neutral-700 text-left" aria-label="Ver detalhes do cupom">
          O desconto será aplicado no final
          <Info size={13} strokeWidth={2} className="shrink-0" />
        </button>
      </div>
      <button onClick={onRemove} aria-label="Remover cupom" className="shrink-0 p-1 text-neutral-900 active:scale-90 transition-transform">
        <Trash2 size={22} strokeWidth={1.6} />
      </button>
    </div>
  )
}

export function CouponDetailsModal({ coupon, onClose }) {
  const { text, rules } = couponDetails(coupon)
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center" role="dialog" aria-modal="true" aria-labelledby="cupom-detalhes-titulo">
      <div className="absolute inset-0 bg-black/50 animate-fade-in" onClick={onClose} />
      <div className="relative w-full max-w-[440px] bg-white rounded-t-[24px] px-4 pt-3 pb-6 animate-slide-up">
        <div className="flex justify-center pb-4"><div className="w-10 h-1 bg-neutral-300 rounded-full" /></div>
        <img src="/img/cupom-detalhes.png" alt="" className="mx-auto w-[160px] h-[160px] object-contain" />
        <h2 id="cupom-detalhes-titulo" className="mt-3 text-center font-brand font-bold text-[16px] text-neutral-900">Detalhes do cupom</h2>
        <p className="mt-4 font-brand text-[14px] leading-snug text-neutral-900">{text}</p>
        <p className="mt-4 font-brand font-bold text-[12px] text-neutral-900">Regras de uso:</p>
        <ul className="mt-2 list-disc pl-6 flex flex-col gap-2 font-brand text-[12px] text-neutral-900">
          {rules.map((r) => <li key={r}>{r}</li>)}
        </ul>
        <button onClick={onClose} className="mt-6 w-full h-12 rounded-lg bg-primary text-white font-brand font-bold text-[14px] active:scale-[0.99] transition-transform">
          Ok, entendi
        </button>
        <button onClick={onClose} className="mt-2 w-full h-12 rounded-lg text-primary font-brand font-bold text-[14px] active:scale-[0.99] transition-transform">
          Fechar
        </button>
      </div>
    </div>
  )
}

// Sem props: controla sozinho qual cupom está aplicado (um por vez). Ao aplicar, a lista
// vira o card "Cupom validado!" (o "i" abre os detalhes e a lixeira remove o cupom).
// Com `isApplied`/`onToggle`: quem usa decide (ex.: checkout liga o cashback ao total).
export function CouponCarousel({ isApplied, onToggle }) {
  const [appliedId, setAppliedId] = useState(null)
  const [detailsOpen, setDetailsOpen] = useState(false)
  const controlled = Boolean(isApplied && onToggle)
  const applied = controlled ? isApplied : (id) => appliedId === id
  const toggle = controlled ? onToggle : (id) => setAppliedId((cur) => (cur === id ? null : id))

  const appliedCoupon = !controlled && cartCoupons.find((c) => c.id === appliedId)
  if (appliedCoupon) {
    return (
      <>
        <CouponValidated onInfo={() => setDetailsOpen(true)} onRemove={() => { setDetailsOpen(false); setAppliedId(null) }} />
        {detailsOpen && <CouponDetailsModal coupon={appliedCoupon} onClose={() => setDetailsOpen(false)} />}
      </>
    )
  }

  return (
    <div className="flex gap-2 px-2 overflow-x-auto hide-scrollbar snap-x snap-mandatory scroll-px-2">
      {cartCoupons.map((c) => (
        <CouponCard key={c.id} coupon={c} applied={applied(c.id)} onToggle={() => toggle(c.id)} />
      ))}
    </div>
  )
}
