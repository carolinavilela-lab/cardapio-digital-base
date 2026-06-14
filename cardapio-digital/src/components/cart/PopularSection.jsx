import { SectionTitle } from '../home/SectionTitle'
import { PopularProductCard } from './PopularProductCard'

export function PopularSection({ products, onAdd }) {
  return (
    <>
      <SectionTitle>Peça também</SectionTitle>
      <div className="bg-neutral-100 pb-4">
        <div className="mx-4 bg-white rounded-[24px] py-4">
          <div className="flex gap-4 px-4 overflow-x-auto hide-scrollbar">
            {products.map((p) => (
              <PopularProductCard key={p.id} product={p} onAdd={() => onAdd(p)} />
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
