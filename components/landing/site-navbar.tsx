import { Camera } from 'lucide-react'
import { WhatsAppIcon } from './whatsapp-icon'
import { eventInfo, WHATSAPP_URL } from '@/lib/event-data'

export function SiteNavbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/75">
      <nav
        aria-label="Navegación principal"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6"
      >
        <a href="#inicio" className="flex min-w-0 items-center gap-2.5 font-semibold text-foreground">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Camera className="size-4" aria-hidden="true" />
          </span>
          <span className="truncate">{eventInfo.name}</span>
        </a>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Apartar cupo por WhatsApp"
          className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          <WhatsAppIcon className="size-5" />
          Apartar cupo
        </a>
      </nav>
    </header>
  )
}
