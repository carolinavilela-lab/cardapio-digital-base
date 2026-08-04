import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronLeft, Search } from 'lucide-react'
import { useOrder } from '../context/OrderContext'
import { bairros, ADDRESS_CITY } from '../data/menu'
import { trackEvent, EVENTS } from '../lib/amplitude'

export function EnderecoBairro() {
  const navigate = useNavigate()
  const { setAddressDraft } = useOrder()
  const [search, setSearch] = useState('')

  useEffect(() => {
    trackEvent(EVENTS.NEW_ORDER_ADDRESS)
  }, [])

  const list = bairros.filter((b) => b.toLowerCase().includes(search.toLowerCase().trim()))

  const select = (bairro) => {
    setAddressDraft({ bairro, city: ADDRESS_CITY })
    navigate('/endereco/finalizar')
  }

  return (
    <div className="max-w-[440px] mx-auto bg-white min-h-screen relative">
      {/* Header */}
      <header className="flex items-center justify-between px-4 py-2 border-b border-neutral-100">
        <div className="flex items-center gap-2 py-1">
          <button onClick={() => navigate(-1)} aria-label="Voltar" className="text-neutral-900 active:scale-90 transition-transform">
            <ChevronLeft size={20} />
          </button>
          <span className="font-brand font-medium text-[14px] leading-none text-neutral-900">Novo endereço</span>
        </div>
        <span className="bg-success text-white font-brand font-medium text-[12px] leading-none px-1.5 py-1 rounded">
          Ambiente seguro
        </span>
      </header>

      <h2 className="px-4 pt-4 pb-3 font-brand font-bold text-[18px] text-neutral-900">Selecione seu bairro</h2>

      {/* Busca */}
      <div className="bg-neutral-100 px-4 py-3">
        <div className="flex items-center gap-2 h-14 px-4 rounded-2xl bg-white shadow-sm">
          <Search size={18} className="text-neutral-700 shrink-0" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Pesquise pelo nome"
            className="flex-1 min-w-0 bg-transparent outline-none font-brand text-[14px] text-neutral-900 placeholder:text-neutral-700"
          />
        </div>
      </div>

      {/* Lista */}
      <div className="bg-white rounded-t-[24px] overflow-hidden">
        {list.map((b) => (
          <button
            key={b}
            onClick={() => select(b)}
            className="w-full flex items-center justify-between px-4 py-4 border-b border-neutral-100 text-left active:bg-neutral-100/60 transition-colors"
          >
            <span className="font-brand font-semibold text-[14px] text-neutral-900">{b}</span>
            <span className="w-6 h-6 rounded-full border border-neutral-700 shrink-0" />
          </button>
        ))}
      </div>
    </div>
  )
}
