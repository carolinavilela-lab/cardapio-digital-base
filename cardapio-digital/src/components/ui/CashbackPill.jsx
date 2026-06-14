import { DollarSign } from 'lucide-react'

export function CashbackPill({ value }) {
  return (
    <div className="inline-flex items-center gap-1.5 bg-cashback-light rounded-full pl-1 pr-2.5 py-1">
      <span className="w-5 h-5 rounded-full bg-cashback flex items-center justify-center shrink-0">
        <DollarSign size={11} strokeWidth={2.5} className="text-white" />
      </span>
      <span className="font-brand text-[12px] leading-none text-neutral-900">
        Você vai ganhar <b className="font-semibold">R$ {value}</b> de cashback
      </span>
    </div>
  )
}
