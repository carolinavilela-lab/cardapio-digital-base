export function Button({ children, variant = 'primary', size = 'md', className = '', ...props }) {
  const base = 'font-brand font-extrabold rounded-xl transition-all duration-150 flex items-center justify-center gap-2 active:scale-95 disabled:opacity-50 disabled:pointer-events-none'

  const variants = {
    primary:   'bg-primary text-white hover:bg-primary-dark',
    secondary: 'bg-neutral-100 text-neutral-900 hover:bg-neutral-300',
    outline:   'border-2 border-primary text-primary hover:bg-primary-light',
    ghost:     'text-neutral-700 hover:bg-neutral-100',
    danger:    'bg-red-500 text-white hover:bg-red-600',
  }

  const sizes = {
    sm: 'h-9  px-4  text-sm',
    md: 'h-12 px-5  text-sm',
    lg: 'h-14 px-6  text-base',
    full: 'h-14 w-full text-base',
  }

  return (
    <button className={`${base} ${variants[variant]} ${sizes[size]} ${className}`} {...props}>
      {children}
    </button>
  )
}
