import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'
import { BottomNav } from '../components/home/BottomNav'
import { useOrder } from '../context/OrderContext'
import { trackEvent, EVENTS } from '../lib/amplitude'
import { CuponsTab } from '../components/promos/CuponsTab'
import { CashbackTab } from '../components/promos/CashbackTab'
import { CompreGanheMaisTab } from '../components/promos/CompreGanheMaisTab'

const TABS = [
  { id: 'cupons',   label: 'Cupons' },
  { id: 'cashback', label: 'Cashback' },
  { id: 'compre',   label: 'Compre+GanheMais' },
]

export function Promos() {
  const navigate = useNavigate()
  const { isIdentified } = useOrder()
  const [tab, setTab] = useState('cupons')

  useEffect(() => {
    trackEvent(EVENTS.PROMOTIONS)
  }, [])

  return (
    <div className="max-w-[440px] mx-auto bg-neutral-100 min-h-screen flex flex-col">
      <header className="flex items-center gap-2 px-4 py-3 bg-white border-b border-neutral-100 shrink-0">
        <button onClick={() => navigate('/')} className="text-neutral-900 active:scale-90 transition-transform">
          <ChevronLeft size={22} />
        </button>
        <span className="font-brand font-medium text-[14px] leading-none text-neutral-900">Promoções</span>
      </header>

      <div className="flex items-center gap-6 h-12 px-4 py-2 bg-white border-b border-neutral-100 shrink-0 overflow-x-auto hide-scrollbar">
        {TABS.map((t) => {
          const active = tab === t.id
          return (
            <button
              key={t.id}
              onClick={() => {
                trackEvent(EVENTS.PROMOTIONS_TAB, { tab: t.id })
                if (t.id === 'cashback') trackEvent(EVENTS.LOYALTY_PROGRAM_VIEWED)
                setTab(t.id)
              }}
              className="shrink-0 flex flex-col items-center gap-[2px] h-6 justify-center"
            >
              <span className={`font-brand font-bold text-[12px] leading-none whitespace-nowrap ${active ? 'text-primary' : 'text-neutral-700'}`}>
                {t.label}
              </span>
              <span className={`h-[2px] w-6 rounded-full ${active ? 'bg-primary' : 'bg-transparent'}`} />
            </button>
          )
        })}
      </div>

      <div className="flex-1 overflow-y-auto flex flex-col min-h-0">
        {tab === 'cupons'   && <CuponsTab />}
        {tab === 'cashback' && <CashbackTab isIdentified={isIdentified} />}
        {tab === 'compre'   && <CompreGanheMaisTab isIdentified={isIdentified} />}
      </div>

      {!isIdentified && (
        <div className="fixed bottom-[56px] left-1/2 -translate-x-1/2 w-full max-w-[440px] z-20 bg-white border-t border-neutral-100 p-4">
          <button
            onClick={() => {
              if (tab === 'cashback') trackEvent(EVENTS.PROMOTIONS_LOYALTY_REDEEM)
              if (tab === 'compre') trackEvent(EVENTS.PROMOTIONS_CG_REDEEM)
              navigate('/identificacao?returnTo=/promos')
            }}
            className="w-full flex items-center justify-center py-4 rounded-lg bg-primary text-white font-brand font-bold text-[14px] active:scale-[0.99] transition-transform"
          >
            Identifique-se
          </button>
        </div>
      )}

      <BottomNav />
    </div>
  )
}
