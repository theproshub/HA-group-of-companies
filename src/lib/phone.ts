/**
 * Turns a human-readable phone number into a wa.me click-to-chat URL.
 * wa.me requires digits only — no plus sign, spaces, dashes or parentheses.
 */
export function toWhatsAppUrl(displayNumber: string, message?: string): string {
  const digits = displayNumber.replace(/\D/g, '')
  if (digits.length === 0) {
    throw new Error(`Cannot build a WhatsApp URL from "${displayNumber}": no digits found.`)
  }
  const base = `https://wa.me/${digits}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}

/** Turns a human-readable phone number into a tel: href, preserving the country prefix. */
export function toTelHref(displayNumber: string): string {
  const digits = displayNumber.replace(/\D/g, '')
  if (digits.length === 0) {
    throw new Error(`Cannot build a tel: href from "${displayNumber}": no digits found.`)
  }
  return `tel:+${digits}`
}
