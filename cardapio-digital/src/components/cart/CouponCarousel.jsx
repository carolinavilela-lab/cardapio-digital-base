import { useState } from 'react'
import { cartCoupons } from '../../data/cupons'
import { CouponCard } from './CouponCard'

export function CouponCarousel() {
  const [appliedId, setAppliedId] = useState(null)

  return (
    <div className="flex gap-2 px-4 overflow-x-auto hide-scrollbar snap-x snap-mandatory scroll-px-4">
      {cartCoupons.map((c) => (
        <CouponCard
          key={c.id}
          coupon={c}
          applied={appliedId === c.id}
          onToggle={() => setAppliedId((cur) => (cur === c.id ? null : c.id))}
        />
      ))}
    </div>
  )
}
