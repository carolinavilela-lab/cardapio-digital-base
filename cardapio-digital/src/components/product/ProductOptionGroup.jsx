import { useState } from 'react'
import { ChevronDown, Check } from 'lucide-react'

function OptionRow({ option, selected, onToggle }) {
  return (
    <button
      onClick={onToggle}
      className="w-full flex items-center gap-4 px-4 py-3 text-left active:bg-neutral-100/60 transition-colors"
    >
      <div className="flex-1 min-w-0 flex items-start gap-4">
        {option.image && (
          <img
            src={option.image}
            alt={option.name}
            className="w-12 h-12 rounded shrink-0 object-cover"
          />
        )}
        <div className="flex-1 min-w-0 flex flex-col gap-1">
          <p className="font-brand font-semibold text-[14px] leading-none text-neutral-900">{option.name}</p>
          {option.description && <p className="font-brand text-[12px] leading-snug text-neutral-700">{option.description}</p>}
          {option.price > 0 && <p className="font-brand font-semibold text-[12px] leading-none text-neutral-700">+ R$ {option.price.toFixed(2).replace('.', ',')}</p>}
        </div>
      </div>

      {/* Seletor */}
      <div className="w-11 h-11 flex items-center justify-center shrink-0">
        <span
          className={`w-6 h-6 rounded-lg border flex items-center justify-center transition-colors ${
            selected ? 'bg-primary border-primary' : 'border-neutral-700'
          }`}
        >
          {selected && <Check size={14} strokeWidth={3} className="text-white" />}
        </span>
      </div>
    </button>
  )
}

export function ProductOptionGroup({ group, selectedIds, onToggle, innerRef, shake }) {
  const [open, setOpen] = useState(true)
  const met = selectedIds.length >= group.min

  return (
    <div className="bg-neutral-100" ref={innerRef}>
      <div className={`bg-white rounded-[24px] overflow-hidden ${shake ? 'animate-shake' : ''}`}>
        {/* Cabeçalho */}
        <button
          onClick={() => setOpen((o) => !o)}
          className="w-full flex items-center gap-2 px-4 pt-4 pb-3 text-left"
        >
          <div className="flex-1 min-w-0 flex flex-col">
            <p className="font-brand font-semibold text-[14px] leading-tight text-neutral-900">{group.name}</p>
            {group.subtitle && (
              <p className="font-brand text-[12px] leading-tight text-neutral-700 mt-0.5">{group.subtitle}</p>
            )}
          </div>
          {group.required && (
            <span
              className={`shrink-0 inline-flex items-center px-2 py-1 rounded-full font-brand font-semibold text-[12px] leading-none text-neutral-900 transition-colors ${
                met ? 'bg-neutral-300' : 'bg-primary-light'
              }`}
            >
              {met ? 'Selecionado' : 'Obrigatório'}
            </span>
          )}
          <ChevronDown
            size={20}
            className={`shrink-0 text-neutral-700 transition-transform ${open ? '' : '-rotate-90'}`}
          />
        </button>

        {/* Opções */}
        {open &&
          group.options.map((option, i) => (
            <div key={option.id}>
              {i > 0 && <div className="mx-4 h-px bg-neutral-100" />}
              <OptionRow
                option={option}
                selected={selectedIds.includes(option.id)}
                onToggle={() => onToggle(group, option.id)}
              />
            </div>
          ))}

        <div className="h-2" />
      </div>
    </div>
  )
}
