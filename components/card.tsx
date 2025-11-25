import type React from "react"

interface CardProps {
  children: React.ReactNode
  className?: string
  title?: string
  description?: string
}

export function Card({ children, className = "", title, description }: CardProps) {
  return (
    <div
      className={`bg-white rounded-lg border border-border p-6 shadow-sm hover:shadow-md transition-shadow ${className}`}
    >
      {title && <h3 className="text-lg font-semibold text-foreground mb-1">{title}</h3>}
      {description && <p className="text-sm text-muted-foreground mb-4">{description}</p>}
      {children}
    </div>
  )
}
