import { cn } from '@/lib/cn'
import { CONTACT } from '@/content/site'
import { toWhatsAppUrl } from '@/lib/phone'

const VARIANTS = {
  solid: 'bg-stamp text-stamp-ink hover:opacity-90 px-4 py-2.5',
  outline: 'border-ink text-ink hover:bg-ink hover:text-copy border-2 px-4 py-2.5',
  inline: 'text-stamp underline underline-offset-4 hover:opacity-80',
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
        'data inline-flex items-center gap-2 text-xs tracking-[0.12em] uppercase transition-opacity',
        VARIANTS[variant],
        className,
      )}
    >
      {children}
    </a>
  )
}
