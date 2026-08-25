import { cn } from '@/lib/cn'
import { CONTACT } from '@/content/site'
import { toWhatsAppUrl } from '@/lib/phone'

/* min-h-11 is 44px — WCAG 2.5.5 / Apple HIG. These were shipping at 31–36px. */
const VARIANTS = {
  solid: 'bg-stamp text-stamp-ink hover:opacity-90 min-h-11 px-4 py-2.5',
  outline: 'border-ink text-ink hover:bg-ink hover:text-copy min-h-11 border-2 px-4 py-2.5',
  inline: 'text-stamp underline underline-offset-4 hover:opacity-80 min-h-11 py-3',
} as const

export default function WhatsAppLink({
  children = 'Message us on WhatsApp',
  variant = 'solid',
  className,
  message = CONTACT.whatsappMessage,
}: {
  children?: React.ReactNode
  variant?: keyof typeof VARIANTS
  className?: string
  message?: string
}) {
  return (
    <a
      href={toWhatsAppUrl(CONTACT.primaryPhone.display, message)}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        'data inline-flex items-center justify-center gap-2 text-xs tracking-[0.12em] uppercase transition-opacity',
        VARIANTS[variant],
        className,
      )}
    >
      {children}
    </a>
  )
}
