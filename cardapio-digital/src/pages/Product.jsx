import { useState } from 'react'
import { BottomSheet } from '../components/molecules/BottomSheet'
import { Button } from '../components/atoms/Button'
import { Counter } from '../components/atoms/Counter'
import { Price } from '../components/atoms/Price'
import { Badge } from '../components/atoms/Badge'
import { getOptionGroups } from '../data/mockData'
import { useCart } from '../context/CartContext'
import { Check } from 'lucide-react'

function OptionGroup({ group, selections, onChange }) {
  const isSingle = group.max === 1

  const getQty = (optId) => {
    const found = selections.find((s) => s.id === optId)
    return found ? found.qty : 0
  }

  const handleSingle = (opt) => {
    onChange(group.id, [{ ...opt, qty: 1 }])
  }

  const handleMultiToggle = (opt) => {
    const existing = selections.find((s) => s.id === opt.id)
    if (existing) {
      onChange(group.id, selections.filter((s) => s.id !== opt.id))
    } else {
      const total = selections.reduce((sum, s) => sum + s.qty, 0)
      if (total < group.max) {
        onChange(group.id, [...selections, { ...opt, qty: 1 }])
      }
    }
  }

  const handleQty = (opt, qty) => {
    if (qty === 0) {
      onChange(group.id, selections.filter((s) => s.id !== opt.id))
    } else {
      const totalOthers = selections.filter((s) => s.id !== opt.id).reduce((sum, s) => sum + s.qty, 0)
      if (totalOthers + qty <= group.max) {
        onChange(group.id, selections.map((s) => s.id === opt.id ? { ...s, qty } : s))
      }
    }
  }

  const totalSelected = selections.reduce((sum, s) => sum + s.qty, 0)

  return (
    <div className="mb-5">
      {/* Header do grupo */}
      <div className="flex items-center justify-between mb-3">
        <div>
          <h4 className="font-brand font-bold text-neutral-900 text-sm">{group.name}</h4>
          <p className="text-xs text-neutral-700 mt-0.5">
            {group.required ? 'Obrigatório' : 'Opcional'}
            {!isSingle && group.max > 1 && ` · até ${group.max}`}
          </p>
        </div>
        {group.required && (
          <Badge variant={totalSelected >= group.min ? 'success' : 'default'}>
            {totalSelected >= group.min ? '✓' : `${group.min} obrigatório${group.min > 1 ? 's' : ''}`}
          </Badge>
        )}
      </div>

      {/* Opções */}
      <div className="flex flex-col gap-2">
        {group.options.map((opt) => {
          const qty = getQty(opt.id)
          const isSelected = qty > 0
          const selectedItem = isSingle
            ? selections.some((s) => s.id === opt.id)
            : isSelected

          return (
            <div
              key={opt.id}
              className={`
                flex items-center justify-between p-3 rounded-xl border-2 transition-all duration-150
                ${selectedItem ? 'border-primary bg-primary-light' : 'border-neutral-100 bg-white'}
              `}
            >
              <div className="flex items-center gap-3 flex-1 min-w-0">
                {/* Checkbox / Radio visual */}
                {isSingle ? (
                  <button
                    onClick={() => handleSingle(opt)}
                    className={`w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-all ${
                      selectedItem ? 'border-primary bg-primary' : 'border-neutral-300'
                    }`}
                  >
                    {selectedItem && <div className="w-2 h-2 rounded-full bg-white" />}
                  </button>
                ) : (
                  <button
                    onClick={() => handleMultiToggle(opt)}
                    className={`w-5 h-5 rounded-md border-2 flex-shrink-0 flex items-center justify-center transition-all ${
                      isSelected ? 'border-primary bg-primary' : 'border-neutral-300'
                    }`}
                  >
                    {isSelected && <Check size={12} strokeWidth={3} className="text-white" />}
                  </button>
                )}

                <div className="min-w-0">
                  <p className={`font-brand font-semibold text-sm leading-tight ${selectedItem ? 'text-primary' : 'text-neutral-900'}`}>
                    {opt.name}
                  </p>
                  {opt.price > 0 && (
                    <p className="text-xs text-neutral-700 mt-0.5">+ R$ {opt.price.toFixed(2).replace('.', ',')}</p>
                  )}
                </div>
              </div>

              {/* Counter de quantidade (apenas multi com qty) */}
              {!isSingle && isSelected && group.max > 1 && (
                <Counter
                  value={qty}
                  min={1}
                  max={group.max - selections.filter((s) => s.id !== opt.id).reduce((sum, s) => sum + s.qty, 0) + qty}
                  onChange={(v) => handleQty(opt, v)}
                  size="sm"
                />
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export function ProductSheet({ product, isOpen, onClose }) {
  const { addItem } = useCart()
  const [qty, setQty] = useState(1)
  const [groupSelections, setGroupSelections] = useState({})

  const optionGroups = product ? getOptionGroups(product.id) : []

  const handleGroupChange = (groupId, newSelections) => {
    setGroupSelections((prev) => ({ ...prev, [groupId]: newSelections }))
  }

  const allRequiredMet = optionGroups
    .filter((g) => g.required)
    .every((g) => {
      const sel = groupSelections[g.id] || []
      return sel.reduce((sum, s) => sum + s.qty, 0) >= g.min
    })

  const selectedOptions = Object.values(groupSelections).flat()
  const extrasTotal = selectedOptions.reduce((sum, opt) => sum + (opt.price || 0) * (opt.qty || 1), 0)
  const unitPrice = product ? product.price + extrasTotal : 0
  const totalPrice = unitPrice * qty

  const handleAdd = () => {
    if (!allRequiredMet) return
    addItem(product, qty, selectedOptions)
    setQty(1)
    setGroupSelections({})
    onClose()
  }

  const handleClose = () => {
    setQty(1)
    setGroupSelections({})
    onClose()
  }

  if (!product) return null

  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={handleClose}
      footer={
        <div className="flex items-center gap-3">
          <Counter value={qty} onChange={setQty} min={1} max={20} />
          <Button
            variant="primary"
            size="lg"
            className="flex-1"
            onClick={handleAdd}
            disabled={!allRequiredMet}
          >
            Adicionar · <Price value={totalPrice} size="md" className="text-white" />
          </Button>
        </div>
      }
    >
      {/* Imagem do produto */}
      <div className="w-full aspect-[16/9] overflow-hidden bg-neutral-100">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Info do produto */}
      <div className="px-5 pt-4 pb-2">
        <div className="flex items-start justify-between gap-2">
          <h2 className="font-brand font-extrabold text-xl text-neutral-900 leading-tight flex-1">
            {product.name}
          </h2>
          {product.popular && <Badge variant="popular">⭐ Popular</Badge>}
        </div>
        <p className="text-sm text-neutral-700 mt-2 leading-relaxed">{product.description}</p>
        <Price value={product.price} size="lg" className="mt-3 block" />
      </div>

      {/* Divisor */}
      {optionGroups.length > 0 && (
        <div className="h-2 bg-neutral-100 my-3" />
      )}

      {/* Grupos de opcionais */}
      {optionGroups.length > 0 && (
        <div className="px-5 pb-4">
          {optionGroups.map((group) => (
            <OptionGroup
              key={group.id}
              group={group}
              selections={groupSelections[group.id] || []}
              onChange={handleGroupChange}
            />
          ))}
        </div>
      )}
    </BottomSheet>
  )
}
