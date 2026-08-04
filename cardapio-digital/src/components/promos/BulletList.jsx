export function BulletList({ items }) {
  return (
    <ul className="flex flex-col gap-1.5">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-2 font-brand text-[13px] text-neutral-700">
          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-neutral-700 shrink-0" />
          {item}
        </li>
      ))}
    </ul>
  )
}
