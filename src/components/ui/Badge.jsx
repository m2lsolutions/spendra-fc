// src/components/ui/Badge.jsx
export function Badge({ children, variant = 'default', className = '' }) {
  const variants = {
    default: 'bg-white/10 text-gray-300',
    income: 'bg-brand-500/15 text-brand-400',
    expense: 'bg-red-500/15 text-red-400',
    info: 'bg-blue-500/15 text-blue-400',
    warning: 'bg-yellow-500/15 text-yellow-400',
  }

  return (
    <span
      className={`inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  )
}
