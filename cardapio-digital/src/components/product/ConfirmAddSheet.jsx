import { useState, useEffect } from 'react'
import { BottomSheet } from '../molecules/BottomSheet'
import { QtyStepper } from '../ui/QtyStepper'

export function ConfirmAddSheet({ open, productName, initialQty = 1, initialObs = '', onContinue, onGoToCart, onClose }) {
  const [qty, setQty] = useState(initialQty)
  const [obs, setObs] = useState(initialObs)

  useEffect(() => {
    if (open) {
      setQty(initialQty)
      setObs(initialObs)
    }
  }, [open, initialQty, initialObs])

  return (
    <BottomSheet
      isOpen={open}
      onClose={onClose}
      maxHeight="92vh"
      footer={
        <div className="flex flex-col gap-2">
          <button
            onClick={() => onGoToCart(qty, obs)}
            className="w-full h-12 rounded-lg bg-primary text-white font-brand font-extrabold text-[14px] active:scale-[0.99] transition-transform"
          >
            Avançar para o carrinho
          </button>
          <button
            onClick={() => onContinue(qty, obs)}
            className="w-full h-12 rounded-lg text-primary font-brand font-extrabold text-[14px] active:scale-[0.99] transition-transform"
          >
            Continuar comprando
          </button>
        </div>
      }
    >
      {/* Ilustração + título */}
      <div className="flex flex-col items-center gap-4 px-4 pt-2 pb-4">
        <img src="/img/cart-success-v2.png" alt="" className="w-[136px] h-[125px] object-contain" />
        <p className="font-brand font-semibold text-[16px] leading-5 text-neutral-900 text-center">
          {productName} adicionado ao carrinho
        </p>
      </div>

      <div className="mx-4 h-px bg-neutral-100" />

      {/* Quantidade */}
      <div className="flex items-center justify-between px-4 py-4">
        <p className="font-brand font-bold text-[13px] text-neutral-900">Quantidade</p>
        <QtyStepper value={qty} onChange={setQty} min={1} />
      </div>

      <div className="mx-4 h-px bg-neutral-100" />

      {/* Observação */}
      <div className="px-4 py-4 flex flex-col gap-2">
        <p className="font-brand font-bold text-[13px] text-neutral-900">Observação</p>
        <textarea
          value={obs}
          onChange={(e) => setObs(e.target.value)}
          placeholder="Ex.: Sem cebola"
          rows={1}
          className="w-full resize-none rounded-lg border border-neutral-100 p-4 font-brand text-[14px] text-neutral-900 placeholder:text-neutral-700 outline-none focus:border-neutral-300 transition-colors"
        />
      </div>
    </BottomSheet>
  )
}
