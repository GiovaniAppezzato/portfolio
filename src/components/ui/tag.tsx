import type { ComponentProps } from 'react'
import { cn } from '@/lib/cn'

export function Tag({ className, ...props }: ComponentProps<'span'>) {
  return (
    <span
      className={cn(
        'inline-flex rounded-full px-3.5 py-1.5 text-support text-text-body inset-ring inset-ring-border-default',
        className,
      )}
      {...props}
    />
  )
}
