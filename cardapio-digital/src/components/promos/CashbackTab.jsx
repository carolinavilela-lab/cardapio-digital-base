import { useState } from 'react'
import { Info, DollarSign } from 'lucide-react'
import { regrasUso, faq, paymentIcons } from '../../data/promos'
import { Accordion } from './Accordion'
import { BulletList } from './BulletList'
import { trackEvent, EVENTS } from '../../lib/amplitude'

export function CashbackTab({ isIdentified }) {
  const [usarCashback, setUsarCashback] = useState(true)

  return (
    <div className="flex flex-col pb-28">
      <div className="bg-cashback px-4 pt-8 pb-10 flex items-center justify-between">
        <div>
          {isIdentified ? (
            <>
              <p className="font-brand font-bold text-[24px] text-white leading-none">R$ 46,80</p>
              <p className="font-brand text-[13px] text-white/80 mt-1">Saldo cashback disponível</p>
            </>
          ) : (
            <p className="font-brand font-bold text-[24px] text-white leading-none">Cashback</p>
          )}
        </div>
        <span className="flex items-center gap-1.5 rounded-full px-2 py-1.5" style={{ backgroundColor: 'rgba(42,42,42,0.5)' }}>
          <span className="w-5 h-5 rounded-full bg-cashback flex items-center justify-center shrink-0">
            <DollarSign size={11} strokeWidth={2.5} className="text-white" />
          </span>
          <span className="font-brand font-bold text-[12px] text-white pr-1">3% de cashback</span>
        </span>
      </div>

      <div className="flex flex-col gap-3 -mt-6">
        <div className="bg-white rounded-[24px] w-full px-4 py-5 flex flex-col items-center gap-3">
          <div className="flex items-center gap-2">
            {paymentIcons.map((p) => (
              <img key={p.alt} src={p.src} alt={p.alt} className="h-6 w-auto" />
            ))}
          </div>
          <div className="text-center">
            <p className="font-brand font-bold text-[15px] text-neutral-900">Pague online e ganhe cashback</p>
            <p className="font-brand text-[13px] text-neutral-700 mt-0.5">A facilidade com seu dinheiro de volta</p>
          </div>
        </div>

        {isIdentified && (
          <div className="bg-white rounded-xl mx-4 px-4 py-4 flex items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-brand font-semibold text-[14px] text-neutral-900">Usar cashback</span>
                <Info size={14} className="text-neutral-700" />
              </div>
              <p className="font-brand text-[13px] text-neutral-700 mt-0.5">Aplicar desconto nas compras</p>
            </div>
            <button
              onClick={() => {
                const next = !usarCashback
                setUsarCashback(next)
                if (next) trackEvent(EVENTS.REDEEM_CASHBACK)
              }}
              className={`relative inline-flex items-center w-[44px] h-[24px] rounded-full transition-colors shrink-0 ${usarCashback ? 'bg-cashback' : 'bg-neutral-300'}`}
            >
              <span className={`inline-block w-5 h-5 bg-white rounded-full shadow transition-transform ${usarCashback ? 'translate-x-[22px]' : 'translate-x-[2px]'}`} />
            </button>
          </div>
        )}

        <Accordion title="Regras de uso" className="mx-4">
          <BulletList items={regrasUso} />
        </Accordion>

        <Accordion title="Perguntas frequentes" className="mx-4">
          <div className="flex flex-col gap-5">
            {faq.map((item, i) => (
              <div key={i}>
                <p className="font-brand font-bold text-[13px] text-neutral-900 mb-1">{item.q}</p>
                {item.a.split('\n\n').map((par, j) => (
                  <p key={j} className="font-brand text-[13px] text-neutral-700 leading-relaxed mb-1">{par}</p>
                ))}
              </div>
            ))}
          </div>
        </Accordion>
      </div>
    </div>
  )
}
