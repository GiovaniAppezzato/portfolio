import type { ComponentProps } from 'react'
import { cn } from '@/lib/cn'

const variantClassNames = {
  primary: 'bg-action-primary-bg text-action-primary-text hover:bg-action-primary-bg-hover hover:text-action-primary-text',
  outline:
    'text-text-primary inset-ring-[1.5px] inset-ring-border-strong hover:text-text-accent hover:inset-ring-text-accent',
  'outline-inverse':
    'text-text-inverse inset-ring-[1.5px] inset-ring-text-inverse hover:text-text-inverse-accent hover:inset-ring-text-inverse-accent',
  inverse: 'bg-action-inverse-bg text-action-inverse-text hover:bg-bg-surface hover:text-action-inverse-text',
} as const

type LinkButtonProps = ComponentProps<'a'> & {
  variant?: keyof typeof variantClassNames
}

export function LinkButton({ variant = 'primary', className, ...props }: LinkButtonProps) {
  return (
    <a
      className={cn(
        'inline-flex min-h-12 items-center justify-center rounded-full px-6 text-button no-underline transition-colors duration-fast ease-standard',
        variantClassNames[variant],
        className,
      )}
      {...props}
    />
  )
}
