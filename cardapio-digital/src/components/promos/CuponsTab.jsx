import { useState } from 'react'
import { ChevronDown, ChevronUp, Tag } from 'lucide-react'
import { cupons } from '../../data/promos'
import { BulletList } from './BulletList'
import { trackEvent, EVENTS } from '../../lib/amplitude'

export function CuponsTab() {
  const [openId, setOpenId] = useState(null)

  return (
    <div className="flex flex-col gap-3 px-4 pt-4 pb-28">
      <div>
        <p className="font-brand font-bold text-[16px] text-neutral-900">Cupons de descontos</p>
        <p className="font-brand text-[13px] text-neutral-700 mt-0.5">Aproveite os cupons disponíveis e compre mais</p>
      </div>

      <div className="flex flex-col gap-3">
        {cupons.map((c) => {
          const isOpen = openId === c.id
          return (
            <div key={c.id} className="bg-white rounded-xl overflow-hidden">
              <button
                onClick={() => {
                  if (!isOpen) trackEvent(EVENTS.ON_COUPON_CARD, { coupon_id: c.id, coupon_title: c.title })
                  setOpenId(isOpen ? null : c.id)
                }}
                className="w-full flex items-center gap-3 px-4 py-4"
              >
                <span
                  className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                  style={{ backgroundColor: c.iconBg }}
                >
                  {c.icon
                    ? <img src={c.icon} alt="" className="w-6 h-6" />
                    : <Tag size={18} className="text-primary" />}
                </span>

                <div className="flex-1 text-left">
                  <p className="font-brand font-semibold text-[14px] text-neutral-900">{c.title}</p>
                  <p className="font-brand text-[13px] text-neutral-700 mt-0.5">{c.subtitle}</p>
                </div>

                {isOpen
                  ? <ChevronUp size={20} className="text-neutral-700 shrink-0" />
                  : <ChevronDown size={20} className="text-neutral-700 shrink-0" />}
              </button>

              {isOpen && (
                <div className="px-4 pb-4 border-t border-neutral-100">
                  <p className="font-brand font-semibold text-[13px] text-neutral-900 mt-3 mb-2">
                    Cupom {c.code}:
                  </p>
                  <BulletList items={c.details} />
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
