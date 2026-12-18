import { ExternalLink, MapPin, Plus } from 'lucide-react'
import { WhatsAppIcon } from './whatsapp-icon'
import { eventInfo, faqItems, WHATSAPP_URL } from '@/lib/event-data'
import { primaryActionClass } from '@/lib/landing-styles'

export function FaqContactSection() {
  return (
    <section id="preguntas" className="scroll-mt-20 py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Preguntas rápidas
          </h2>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
            Condiciones básicas del taller y cómo confirmar tu espacio.
          </p>

          <div className="mt-8 divide-y divide-border rounded-2xl border border-border bg-card">
            {faqItems.map((item) => (
              <details key={item.question} className="group p-5 sm:p-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 [&::-webkit-details-marker]:hidden">
                  {item.question}
                  <Plus
                    className="size-5 shrink-0 text-primary transition-transform duration-200 group-open:rotate-45"
                    aria-hidden="true"
                  />
                </summary>
                <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>

        <aside
          aria-labelledby="contacto-titulo"
          className="flex flex-col gap-6 rounded-3xl border border-border bg-card p-6 sm:p-8"
        >
          <div>
            <h2 id="contacto-titulo" className="text-balance text-2xl font-bold tracking-tight text-secondary-foreground">
              Confirma tu cupo
            </h2>
            <p className="mt-2 text-pretty leading-relaxed text-secondary-foreground/80">
              Escríbenos por WhatsApp y te confirmamos disponibilidad. Esta web no vende entradas ni procesa pagos.
            </p>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`${primaryActionClass} mt-6 w-full sm:w-auto`}
            >
              <WhatsAppIcon className="size-5" />
              Apartar cupo por WhatsApp
            </a>
          </div>

          <div className="border-t border-primary/20 pt-6">
            <h3 className="flex items-center gap-2 font-semibold text-secondary-foreground">
              <MapPin className="size-5 text-primary" aria-hidden="true" />
              Ubicación
            </h3>
            <p className="mt-2 text-secondary-foreground/90">{eventInfo.location}</p>
            <p className="text-sm text-secondary-foreground/80">{eventInfo.address}</p>
            <a
              href={eventInfo.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 rounded-md text-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              Ver en el mapa
              <ExternalLink className="size-4" aria-hidden="true" />
              <span className="sr-only">(se abre en una pestaña nueva)</span>
            </a>
          </div>

          <div className="border-t border-primary/20 pt-6">
            <h3 className="font-semibold text-secondary-foreground">Síguenos</h3>
            <ul className="mt-3 flex flex-wrap gap-3">
              {eventInfo.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-primary/30 bg-background px-3 py-1.5 text-sm font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2"
                  >
                    {social.label}
                    <ExternalLink className="size-3.5" aria-hidden="true" />
                    <span className="sr-only">(se abre en una pestaña nueva)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </section>
  )
}
