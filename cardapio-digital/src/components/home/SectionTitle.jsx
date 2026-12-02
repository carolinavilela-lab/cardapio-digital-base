export function SectionTitle({ children, tag }) {
  return (
    <div className="bg-neutral-100 dark:bg-dark-bg flex items-center justify-between gap-4 p-4">
      <p className="font-brand font-bold text-[14px] leading-none text-neutral-900 dark:text-white">{children}</p>
      {tag && (
        <span className="font-brand font-bold text-[12px] leading-none text-primary dark:text-primary-onDark whitespace-nowrap">
          {tag}
        </span>
      )}
    </div>
  )
}
