// src/components/ui/Card.jsx
export function Card({ children, className = '', glow = false, ...props }) {
  return (
    <div
      className={`card ${glow ? 'card-glow' : ''} ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}

export function CardHeader({ children, className = '' }) {
  return (
    <div className={`p-6 pb-4 ${className}`}>
      {children}
    </div>
  )
}

export function CardContent({ children, className = '' }) {
  return (
    <div className={`px-6 pb-6 ${className}`}>
      {children}
    </div>
  )
}
