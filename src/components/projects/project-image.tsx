import { cn } from '@/lib/cn'

type ProjectImageProps = {
  src: string
  alt: string
  loading?: 'eager' | 'lazy'
  className?: string
}

export function ProjectImage({ src, alt, loading = 'lazy', className }: ProjectImageProps) {
  return (
    <div className={cn('relative overflow-hidden bg-bg-placeholder', className)}>
      <img
        src={src}
        alt=""
        loading={loading}
        decoding="async"
        className="absolute inset-0 size-full scale-125 object-cover opacity-90 blur-[22px] saturate-[1.15]"
      />
      <img src={src} alt={alt} loading={loading} decoding="async" className="relative size-full object-contain" />
    </div>
  )
}
