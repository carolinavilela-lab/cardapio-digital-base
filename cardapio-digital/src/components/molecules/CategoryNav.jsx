export function CategoryNav({ categories, activeId, onSelect }) {
  return (
    <nav className="flex gap-2 px-4 overflow-x-auto hide-scrollbar py-1">
      {categories.map((cat) => {
        const active = cat.id === activeId
        return (
          <button
            key={cat.id}
            onClick={() => onSelect(cat.id)}
            className={`
              flex-shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-full
              font-brand font-semibold text-sm whitespace-nowrap
              transition-all duration-200 active:scale-95
              ${active
                ? 'bg-primary text-white shadow-sm'
                : 'bg-white text-neutral-700 hover:bg-neutral-100'
              }
            `}
            style={!active ? { boxShadow: '0 1px 3px rgba(0,0,0,0.06)' } : {}}
          >
            <span className="text-base">{cat.icon}</span>
            <span>{cat.name}</span>
          </button>
        )
      })}
    </nav>
  )
}
