import { compreProdutos } from '../../data/promos'
import { BulletList } from './BulletList'

export function CompreGanheMaisTab({ isIdentified }) {
  return (
    <div className="flex flex-col" style={{ minHeight: 'calc(100vh - 88px)' }}>
      <div className="bg-primary px-4 pt-8 pb-10 shrink-0">
        <p className="font-brand font-extrabold text-[22px] text-white leading-tight">Compre+Ganhe+</p>
        <p className="font-brand text-[13px] text-white/90 mt-1">Quanto mais você compra mais você ganha</p>
      </div>

      <div className="flex-1 flex flex-col -mt-6">
        <div className={`flex-1 bg-white rounded-t-[24px] w-full px-4 py-5 flex flex-col gap-4 ${isIdentified ? 'pb-16' : 'pb-28'}`}>
          <p className="font-brand font-bold text-[14px] text-neutral-900">Compre e ganhe 10% de desconto</p>

          <div className="h-px bg-neutral-100 -mx-4 w-[calc(100%+32px)]" />

          <div>
            <p className="font-brand text-[13px] text-neutral-700 mb-2">Ao comprar R$ 25,00 nas categorias:</p>
            <BulletList items={['Mais pedidos', 'Sobremesas']} />
          </div>

          <div className="h-px bg-neutral-100 -mx-4 w-[calc(100%+32px)]" />

          <div>
            <p className="font-brand text-[13px] text-neutral-700 mb-3">Você ganha desconto nos produtos:</p>
            <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-2 -mx-4 px-4">
              {compreProdutos.map((p) => (
                <div key={p.name} className="flex flex-col gap-2 w-[92px] shrink-0">
                  <div className={`relative w-[92px] h-[92px] rounded-lg overflow-hidden bg-neutral-100 ${p.highlight ? 'ring-2 ring-primary' : 'border border-neutral-100'}`}>
                    <img src={p.img} alt={p.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex flex-col gap-1 w-[92px]">
                    <p className="font-brand font-semibold text-[12px] leading-[13px] text-neutral-900 line-clamp-2">{p.name}</p>
                    <span className="font-brand font-semibold text-[14px] leading-none text-neutral-900">{p.price}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
