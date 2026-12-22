import { cn } from '@/lib/cn'

const upperPath = 'M60 90 L180 190 L320 80 L460 180 L540 90'
const lowerPath = 'M60 270 L180 190 L320 280 L460 180 L540 280'
const nodes = [
  { cx: 60, cy: 90 },
  { cx: 60, cy: 270 },
  { cx: 320, cy: 80 },
  { cx: 320, cy: 280 },
  { cx: 540, cy: 90 },
  { cx: 540, cy: 280 },
]

const pulseClassName = 'animate-network-pulse [stroke-dasharray:10_250] motion-reduce:hidden'

export function NetworkPattern({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 560 360" fill="none" className={cn('h-auto w-full', className)}>
      <g className="stroke-node-main" strokeOpacity={0.28} strokeWidth={1.5}>
        <path d={upperPath} />
        <path d={lowerPath} />
      </g>
      <g className="stroke-node-main" strokeWidth={2.5} strokeLinecap="round">
        <path className={pulseClassName} d={upperPath} />
        <path className={cn(pulseClassName, '[animation-delay:-1.6s]')} d={lowerPath} />
      </g>
      <g className="fill-bg-page stroke-node-main" strokeWidth={1.5} strokeOpacity={0.6}>
        {nodes.map((node) => (
          <circle key={`${node.cx}-${node.cy}`} cx={node.cx} cy={node.cy} r={7} />
        ))}
      </g>
      <rect x={171} y={181} width={18} height={18} rx={4} className="fill-node-support" />
      <circle
        cx={460}
        cy={180}
        r={11}
        className="origin-center animate-network-breathe fill-node-main [transform-box:fill-box] motion-reduce:animate-none"
      />
    </svg>
  )
}
