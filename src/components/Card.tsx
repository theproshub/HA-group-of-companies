import { cn } from '@/lib/cn'

export default function Card({
  children,
  className,
  id,
}: {
  children: React.ReactNode
  className?: string
  id?: string
}) {
  return (
    <div
      id={id}
      className={cn(
        'border-line bg-surface h-full rounded-lg border p-6 transition-colors sm:p-8',
        'hover:border-accent/60',
        className,
      )}
    >
      {children}
    </div>
  )
}
