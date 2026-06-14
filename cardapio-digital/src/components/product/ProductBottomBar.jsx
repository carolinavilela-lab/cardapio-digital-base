export function ProductBottomBar({ total, enabled, onSubmit }) {
  return (
    <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[440px] z-30 bg-white border-t border-neutral-100 p-4">
      <button
        onClick={onSubmit}
        className={`w-full flex items-center justify-between p-4 rounded-lg font-brand font-extrabold text-[14px] transition-colors active:scale-[0.99] ${
          enabled ? 'bg-primary text-white' : 'bg-neutral-100 text-neutral-700'
        }`}
      >
        <span>Avançar</span>
        <span>R$ {total}</span>
      </button>
    </div>
  )
}
