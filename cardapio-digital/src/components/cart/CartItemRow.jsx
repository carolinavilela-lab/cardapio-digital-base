import { Pencil } from 'lucide-react'
import { QtyStepper } from '../ui/QtyStepper'
import { formatBRL } from '../../data/menu'

export function CartItemRow({ item, onQty, onEdit }) {
  const lineTotal = item.unitPrice * item.qty
  const oldLineTotal = item.oldUnitPrice ? item.oldUnitPrice * item.qty : null

  return (
    <div className="flex gap-4 items-start px-4">
      {/* Imagem */}
      <div className="w-12 h-12 rounded-lg border border-neutral-100 overflow-hidden bg-primary shrink-0">
        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
      </div>

      {/* Conteúdo */}
      <div className="flex-1 min-w-0 flex flex-col gap-1">
        {/* Nome + editar */}
        <div className="flex items-start gap-1">
          <p className="font-brand font-semibold text-[14px] leading-tight text-neutral-900 whitespace-nowrap">
            {item.qty} x
          </p>
          <p className="flex-1 min-w-0 font-brand font-semibold text-[14px] leading-tight text-neutral-900">
            {item.name}
          </p>
          {onEdit && (
            <button onClick={onEdit} aria-label="Editar item" className="shrink-0 text-neutral-700 active:scale-90 transition-transform">
              <Pencil size={16} />
            </button>
          )}
        </div>

        {/* Adicionais */}
        {item.options?.map((g, i) => (
          <div key={i} className="font-brand font-medium text-[12px] leading-tight text-neutral-700">
            <p>{g.groupName}</p>
            {g.items.map((o, j) => (
              <div key={j} className="flex gap-1 pl-2">
                <span>{o.qty}</span>
                <span>x</span>
                <span>{o.name}</span>
              </div>
            ))}
          </div>
        ))}

        {/* Observação */}
        {item.observation && (
          <p className="font-brand text-[12px] leading-tight text-neutral-700 italic">Obs.: {item.observation}</p>
        )}

        {/* Preço + quantidade */}
        <div className="flex items-center justify-between mt-1">
          <div className="flex items-center gap-2">
            <span className="font-brand font-semibold text-[14px] leading-none text-neutral-900">
              R$ {formatBRL(lineTotal)}
            </span>
            {oldLineTotal && (
              <span className="font-brand text-[12px] leading-none text-neutral-700 line-through">
                R$ {formatBRL(oldLineTotal)}
              </span>
            )}
          </div>
          <QtyStepper value={item.qty} onChange={onQty} min={0} />
        </div>
      </div>
    </div>
  )
}
