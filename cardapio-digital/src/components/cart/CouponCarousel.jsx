import { useState } from 'react'
import { cartCoupons } from '../../data/cupons'
import { CouponCard } from './CouponCard'

// Sem props: controla sozinho qual cupom está aplicado (um por vez).
// Com `isApplied`/`onToggle`: quem usa decide (ex.: checkout liga o cashback ao total).
export function CouponCarousel({ isApplied, onToggle }) {
  const [appliedId, setAppliedId] = useState(null)
  const applied = isApplied || ((id) => appliedId === id)
  const toggle = onToggle || ((id) => setAppliedId((cur) => (cur === id ? null : id)))

  return (
    <div className="flex gap-2 px-2 overflow-x-auto hide-scrollbar snap-x snap-mandatory scroll-px-2">
      {cartCoupons.map((c) => (
        <CouponCard key={c.id} coupon={c} applied={applied(c.id)} onToggle={() => toggle(c.id)} />
      ))}
    </div>
  )
}
