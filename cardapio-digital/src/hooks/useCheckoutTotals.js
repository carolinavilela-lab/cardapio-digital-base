import { CONVENIENCE_FEE, CASHBACK_BALANCE } from '../data/checkout'

export function useCheckoutTotals({ subtotal, where, payment, useCashback }) {
  const deliveryFee      = where ? where.fee : 0
  const conv             = payment?.online ? CONVENIENCE_FEE : 0
  const cashbackEarn     = subtotal * 0.05
  const cashbackDiscount = useCashback
    ? Math.min(CASHBACK_BALANCE, subtotal + deliveryFee + conv)
    : 0
  const totalFinal       = subtotal + deliveryFee + conv - cashbackDiscount

  return { deliveryFee, conv, cashbackEarn, cashbackDiscount, totalFinal }
}
