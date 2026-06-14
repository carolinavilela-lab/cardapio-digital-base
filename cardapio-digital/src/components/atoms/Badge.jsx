export function Badge({ children, variant = 'default', className = '' }) {
  const variants = {
    default:  'bg-neutral-100 text-neutral-700',
    primary:  'bg-primary text-white',
    cashback: 'bg-cashback text-white',
    success:  'bg-success text-white',
    danger:   'bg-red-500 text-white',
    popular:  'bg-primary-light text-primary font-bold',
  }
  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-brand font-semibold ${variants[variant]} ${className}`}>
      {children}
    </span>
  )
}
