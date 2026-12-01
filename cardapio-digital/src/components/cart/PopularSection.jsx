import { SectionTitle } from '../home/SectionTitle'
import { PopularProductCard } from './PopularProductCard'

export function PopularSection({ products, onAdd }) {
  return (
    <div className="bg-neutral-100">
      <SectionTitle>Peça também</SectionTitle>
      <div className="bg-white rounded-[24px] py-4">
        <div className="flex gap-2 px-4 overflow-x-auto hide-scrollbar snap-x snap-mandatory scroll-px-4">
          {products.map((p) => (
            <PopularProductCard key={p.id} product={p} onAdd={() => onAdd(p)} />
          ))}
        </div>
      </div>
    </div>
  )
}
