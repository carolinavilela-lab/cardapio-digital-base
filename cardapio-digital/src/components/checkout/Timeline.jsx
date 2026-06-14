import { User, MapPin, DollarSign, Check } from 'lucide-react'

function Step({ icon: Icon, label, state }) {
  const color =
    state === 'active' ? 'text-primary' : state === 'done' ? 'text-neutral-900' : 'text-neutral-700'

  return (
    <div className="flex flex-col items-center gap-1 min-w-[56px] px-1.5 py-2">
      <div className="relative">
        <Icon size={16} className={color} strokeWidth={2.2} />
        {state === 'done' && (
          <span className="absolute -right-1.5 -bottom-1 w-3.5 h-3.5 rounded-full bg-primary border border-white flex items-center justify-center">
            <Check size={8} strokeWidth={4} className="text-white" />
          </span>
        )}
      </div>
      <span className={`font-brand font-medium text-[10px] leading-none ${color}`}>{label}</span>
    </div>
  )
}

export function Timeline({ where, payment }) {
  const ondeState = where ? 'done' : 'active'
  const pagState = payment ? 'done' : where ? 'active' : 'upcoming'

  return (
    <div className="bg-white border-t border-b border-neutral-300 flex items-center justify-around px-4">
      <Step icon={User} label="Quem" state="done" />
      <Step icon={MapPin} label="Onde" state={ondeState} />
      <Step icon={DollarSign} label="Pagamento" state={pagState} />
    </div>
  )
}
