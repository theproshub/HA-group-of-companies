import { cn } from '@/lib/cn'
import { CONTACT } from '@/content/site'
import { toWhatsAppUrl } from '@/lib/phone'

const VARIANTS = {
  solid:
    'bg-accent text-accent-contrast hover:opacity-90 rounded-md px-5 py-2.5 text-sm font-semibold',
  outline:
    'border-accent text-accent hover:bg-accent hover:text-accent-contrast rounded-md border px-5 py-2.5 text-sm font-semibold',
  inline: 'text-accent underline underline-offset-4 hover:opacity-80',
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
        'font-body inline-flex items-center gap-2 transition-colors',
        VARIANTS[variant],
        className,
      )}
    >
      {children}
    </a>
  )
}
