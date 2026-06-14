export function ObservationCard({ value, onChange }) {
  return (
    <div className="bg-neutral-100">
      <div className="bg-white rounded-[24px] p-4 flex flex-col gap-3">
        <p className="font-brand font-semibold text-[14px] leading-none text-neutral-900">Observação</p>
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Ex.: Tirar cebola, ovo, etc."
          rows={2}
          className="w-full resize-none rounded-lg border border-neutral-300 p-3 font-brand text-[14px] text-neutral-900 placeholder:text-neutral-700 outline-none focus:border-neutral-700 transition-colors"
        />
      </div>
    </div>
  )
}
