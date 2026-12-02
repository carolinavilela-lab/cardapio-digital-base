import { useState } from 'react'
import { Check } from 'lucide-react'
import { cartCoupons } from '../../data/cupons'
import { CouponCard } from '../cart/CouponCard'
import { CouponDetailsModal } from '../cart/CouponCarousel'
import { BottomSheet } from '../molecules/BottomSheet'

// Checkout: o card de cashback sempre na primeira posição, depois os cupons do carrinho
const checkoutCoupons = [
  ...cartCoupons.filter((c) => c.variant === 'cashback'),
  ...cartCoupons.filter((c) => c.variant !== 'cashback'),
]

function DiscountApplied({ label, onChange }) {
  return (
    <div className="mx-2 flex items-center gap-3 bg-white rounded-[16px] pl-3 pr-4 py-3">
      <span className="w-12 h-12 rounded-full bg-success/40 flex items-center justify-center shrink-0">
        <Check size={22} strokeWidth={2} className="text-neutral-900" />
      </span>
      <p className="flex-1 min-w-0 font-brand font-medium text-[13px] leading-tight text-neutral-900">{label}</p>
      <button onClick={onChange} className="shrink-0 font-brand font-bold text-[14px] text-primary active:opacity-70 transition-opacity">
        Trocar
      </button>
    </div>
  )
}

export function CashbackRulesSheet({ isOpen, onClose }) {
  return (
    <BottomSheet isOpen={isOpen} onClose={onClose} maxHeight="92vh">
      <div className="flex flex-col px-5 pt-2 pb-5">
        <img src="/img/cashback-badge.png" alt="Cashback" className="self-center w-[264px] h-auto" />
        <h2 className="text-center font-brand font-bold text-[16px] text-neutral-900 mt-4 mb-5">Como funciona o cashback?</h2>
        <p className="font-brand text-[13px] leading-[20px] text-neutral-900">As suas compras geram saldo para novos pedidos, confira as regras</p>
        <p className="mt-5 font-brand font-bold text-[13px] text-neutral-900">Regras de uso:</p>
        <ul className="mt-3 list-disc pl-5 flex flex-col gap-1 font-brand text-[13px] leading-[20px] text-neutral-900">
          <li>Todas as compras acumulam créditos;</li>
          <li>O desconto será aplicado na próxima compra;</li>
          <li>Pedido mínimo de R$ 10,00;</li>
          <li>Com pagamento online;</li>
          <li>Cashback válido em produtos selecionados do cardápio.</li>
        </ul>
        <ul className="mt-5 list-disc pl-5 flex flex-col gap-4 font-brand text-[13px] leading-[20px] text-neutral-900">
          <li><b className="font-bold">Confirmação rápida:</b> Assim que o pedido é concluído, liberamos seu saldo.</li>
          <li><b className="font-bold">Tempo de liberação:</b> Seu saldo fica pronto para ser usado em novos pedidos assim que liberado.</li>
        </ul>
        <button
          onClick={onClose}
          className="w-full mt-6 py-[15px] rounded-lg bg-primary text-white font-brand font-bold text-[14px] active:scale-[0.99] transition-transform"
        >
          Ok, entendi
        </button>
      </div>
    </BottomSheet>
  )
}

// Um desconto por pedido: cashback OU cupom. `appliedId` = 'cashback' | id do cupom | null.
// Ao aplicar, a lista some e fica só o card "aplicado" com "Trocar" (que remove o desconto).
export function CheckoutDiscounts({ appliedId, onApply, onRemove }) {
  const [info, setInfo] = useState(null) // 'cashback' | cupom

  if (appliedId) {
    return <DiscountApplied label={appliedId === 'cashback' ? 'Cashback aplicado!' : 'Desconto aplicado'} onChange={onRemove} />
  }

  return (
    <>
      <div className="flex gap-2 px-2 overflow-x-auto hide-scrollbar snap-x snap-mandatory scroll-px-2">
        {checkoutCoupons.map((c) => (
          <CouponCard
            key={c.id}
            coupon={c}
            applied={false}
            onToggle={() => onApply(c.id)}
            onInfo={() => setInfo(c.variant === 'cashback' ? 'cashback' : c)}
          />
        ))}
      </div>
      <CashbackRulesSheet isOpen={info === 'cashback'} onClose={() => setInfo(null)} />
      {info && info !== 'cashback' && <CouponDetailsModal coupon={info} onClose={() => setInfo(null)} />}
    </>
  )
}
