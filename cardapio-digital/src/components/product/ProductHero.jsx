import { useState } from 'react'
import { ChevronLeft, ChevronDown, ChevronUp, DollarSign, Share2 } from 'lucide-react'
import { TagDiscount, TagCashback } from '../ui/Tags'

const roundBtn = 'w-9 h-9 rounded-full bg-white/90 backdrop-blur flex items-center justify-center active:scale-90 transition-transform'

export function ProductHero({ product, video, onBack, onShare, cashbackAmount }) {
  const [expanded, setExpanded] = useState(false)
  const hasMedia = Boolean(video || product.image)

  return (
    <div className="relative">
      {/* Voltar e compartilhar (flutuantes sobre a mídia; na linha quando não há foto) */}
      <div className={`${hasMedia ? 'absolute inset-x-3 top-3 z-10' : 'bg-white px-3 pt-3'} flex items-center justify-between`}>
        <button onClick={onBack} aria-label="Voltar" className={`${roundBtn} ${hasMedia ? '' : 'shadow-md'}`}>
          <ChevronLeft size={20} className="text-neutral-900" />
        </button>
        <button onClick={onShare} aria-label="Compartilhar" className={`${roundBtn} ${hasMedia ? '' : 'shadow-md'}`}>
          <Share2 size={18} className="text-neutral-900" />
        </button>
      </div>

      {/* Mídia do produto (colapsável) */}
      {hasMedia && (
      <div
        className="relative overflow-hidden transition-[height] duration-300 ease-out bg-neutral-900"
        style={{ height: expanded ? 420 : 300 }}
      >
        {video ? (
          <video
            src={video.src}
            poster={video.poster}
            className="absolute inset-0 w-full h-full object-cover object-center"
            autoPlay
            muted
            loop
            playsInline
          />
        ) : (
          <img src={product.image} alt={product.name} className="absolute inset-0 w-full h-full object-cover object-center" />
        )}
      </div>
      )}

      {/* Card de informações */}
      <div className={`relative bg-white p-4 flex flex-col gap-2 ${hasMedia ? '-mt-6 rounded-t-[24px]' : ''}`}>
        {/* Botão de expandir/recolher */}
        {hasMedia && (
        <button
          onClick={() => setExpanded((e) => !e)}
          aria-label={expanded ? 'Recolher imagem' : 'Expandir imagem'}
          className="absolute left-1/2 -translate-x-1/2 -top-3 z-10 w-6 h-6 rounded-full bg-white shadow-md flex items-center justify-center active:scale-90 transition-transform"
        >
          {expanded ? (
            <ChevronUp size={16} className="text-neutral-900" />
          ) : (
            <ChevronDown size={16} className="text-neutral-900" />
          )}
        </button>
        )}

        <h1 className="font-brand font-semibold text-[16px] leading-5 text-neutral-900">{product.name}</h1>

        {/* Preço */}
        <div className="flex flex-col gap-1">
          <span className={`font-brand font-semibold text-[14px] leading-none ${product.oldPrice ? 'text-primary' : 'text-neutral-900'}`}>
            R$ {product.price}
          </span>
          <div className="flex items-center gap-1 flex-wrap">
            {product.oldPrice && (
              <span className="font-brand text-[12px] leading-none text-neutral-700 line-through">R$ {product.oldPrice}</span>
            )}
            {product.discount && <TagDiscount value={product.discount} />}
            {product.cashback && <TagCashback value={product.cashback} />}
          </div>
        </div>

        {/* Cashback que vai ganhar (calculado a partir do % de cashback do produto) */}
        {product.cashback && cashbackAmount && (
          <div className="inline-flex self-start items-center gap-1.5 bg-cashback-light rounded-full pl-1 pr-2.5 py-1">
            <span className="w-5 h-5 rounded-full bg-cashback flex items-center justify-center shrink-0">
              <DollarSign size={11} strokeWidth={2.5} className="text-white" />
            </span>
            <span className="font-brand text-[12px] leading-none text-neutral-900">
              Você vai ganhar <b className="font-semibold">R$ {cashbackAmount}</b> de cashback
            </span>
          </div>
        )}

        {/* Descrição */}
        <p className="font-brand text-[12px] leading-relaxed text-neutral-700">{product.description}</p>
      </div>
    </div>
  )
}
