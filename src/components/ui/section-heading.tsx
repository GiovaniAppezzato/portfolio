import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

type SectionHeadingProps = {
  label: string
  title: ReactNode
  inverse?: boolean
  className?: string
}

export function SectionHeading({ label, title, inverse = false, className }: SectionHeadingProps) {
  return (
    <div className={cn('flex flex-col gap-3', className)}>
      <span className={cn('text-label', inverse ? 'text-text-inverse-muted' : 'text-text-label')}>{label}</span>
      <h2 className="text-heading-1">{title}</h2>
    </div>
  )
}
