const fmt = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })

export function Price({ value, className = '', size = 'md', muted = false }) {
  const sizes = {
    xs: 'text-xs',
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg',
    xl: 'text-2xl',
  }
  return (
    <span className={`font-brand font-bold ${muted ? 'text-neutral-700' : 'text-primary'} ${sizes[size]} ${className}`}>
      {fmt.format(value)}
    </span>
  )
}
