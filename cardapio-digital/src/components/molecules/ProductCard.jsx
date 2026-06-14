import { Badge } from '../atoms/Badge'
import { Price } from '../atoms/Price'
import { Plus } from 'lucide-react'

export function ProductCard({ product, onSelect }) {
  return (
    <button
      onClick={() => onSelect(product)}
      className="group w-full bg-white rounded-xl overflow-hidden text-left transition-all duration-200 hover:shadow-md active:scale-[0.98]"
      style={{ boxShadow: '0 1px 4px rgba(0,0,0,0.08)' }}
    >
      {/* Imagem */}
      <div className="relative w-full aspect-[4/3] overflow-hidden bg-neutral-100">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
        {product.popular && (
          <Badge variant="popular" className="absolute top-2 left-2">
            ⭐ Popular
          </Badge>
        )}
      </div>

      {/* Conteúdo */}
      <div className="p-3 flex flex-col gap-1">
        <h3 className="font-brand font-bold text-neutral-900 text-sm leading-tight line-clamp-1">
          {product.name}
        </h3>

        <p className="text-xs text-neutral-700 leading-snug line-clamp-2 min-h-[2.5rem]">
          {product.description}
        </p>

        {/* Preço + botão */}
        <div className="flex items-center justify-between mt-1">
          <Price value={product.price} size="md" />
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center flex-shrink-0">
            <Plus size={16} strokeWidth={2.5} className="text-white" />
          </div>
        </div>
      </div>
    </button>
  )
}
