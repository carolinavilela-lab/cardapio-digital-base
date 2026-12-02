import { CONVENIENCE_FEE, CASHBACK_BALANCE } from '../data/checkout'

import { cartCoupons } from '../data/cupons'
import { parseBRL } from '../utils/currency'

// discountId: 'cashback' | id de um cupom | null (só um desconto por pedido)
export function useCheckoutTotals({ subtotal, where, payment, discountId }) {
  const deliveryFee      = where ? where.fee : 0
  const conv             = payment?.online ? CONVENIENCE_FEE : 0
  const cashbackEarn     = subtotal * 0.05
  const coupon           = discountId && discountId !== 'cashback' ? cartCoupons.find((c) => c.id === discountId) : null
  const discountValue    = discountId === 'cashback' ? CASHBACK_BALANCE : coupon ? parseBRL(coupon.value || '5,00') : 0
  const discount         = Math.min(discountValue, subtotal + deliveryFee + conv)
  const discountLabel    = discountId === 'cashback' ? 'Desconto cashback' : 'Desconto de cupom'
  const totalFinal       = subtotal + deliveryFee + conv - discount

  return { deliveryFee, conv, cashbackEarn, discount, discountLabel, totalFinal }
}
