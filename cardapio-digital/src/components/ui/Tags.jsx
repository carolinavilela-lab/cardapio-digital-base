export function TagDiscount({ value }) {
  return (
    <span className="inline-flex items-center px-1.5 pt-[4px] pb-[2px] rounded bg-primary text-white font-brand font-medium text-[12px] leading-none whitespace-nowrap">
      {value}%
    </span>
  )
}

export function TagCashback({ value }) {
  return (
    <span className="inline-flex items-center px-1.5 pt-[4px] pb-[2px] rounded bg-cashback text-white font-brand font-medium text-[12px] leading-none whitespace-nowrap">
      {value}% cashback
    </span>
  )
}
