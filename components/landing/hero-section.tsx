import Image from 'next/image'
import { ArrowRight, Calendar, Clock, MapPin, Users } from 'lucide-react'
import { WhatsAppIcon } from './whatsapp-icon'
import { eventInfo, WHATSAPP_URL } from '@/lib/event-data'
import { primaryActionClass, secondaryActionClass } from '@/lib/landing-styles'

const details = [
  { icon: Calendar, text: `${eventInfo.date} • ${eventInfo.time}` },
  { icon: MapPin, text: eventInfo.location },
]

export function HeroSection() {
  return (
    <section id="inicio" className="scroll-mt-20 overflow-hidden pt-28 pb-16 sm:pb-24 lg:pt-36">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 motion-reduce:animate-none">
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-3 py-1 text-sm font-medium text-secondary-foreground">
            <span className="size-2 rounded-full bg-accent" aria-hidden="true" />
            {eventInfo.category}
          </p>

          <h1 className="mt-5 text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Fotos que venden, editadas desde tu celular
          </h1>

          <p className="mt-4 text-pretty text-lg font-medium text-primary">{eventInfo.title}</p>

          <p className="mt-4 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
            Aprende composición, luz natural y edición rápida para tus redes y tu catálogo. Una mañana de práctica
            guiada pensada para emprendedores.
          </p>

          <ul className="mt-8 space-y-3 text-base text-foreground">
            {details.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-start gap-3">
                <Icon className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                <span>{text}</span>
              </li>
            ))}
            <li className="flex items-start gap-3">
              <Clock className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
              <span>{eventInfo.deadline}</span>
            </li>
          </ul>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={primaryActionClass}
            >
              <WhatsAppIcon className="size-5" />
              Apartar cupo por WhatsApp
            </a>
            <a href="#que-incluye" className={secondaryActionClass}>
              Qué incluye
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="relative animate-in fade-in zoom-in-95 duration-700 delay-150 motion-reduce:animate-none">
          <Image
            src="/images/hero-taller.png"
            alt="Grupo de emprendedores fotografiando productos con su celular durante el taller"
            width={1024}
            height={1280}
            priority
            sizes="(min-width: 1024px) 560px, 100vw"
            className="aspect-[4/5] w-full rounded-3xl object-cover shadow-xl"
          />
          <div className="absolute bottom-4 left-4 flex items-center gap-3 rounded-2xl border border-border bg-card p-4 shadow-lg sm:bottom-6 sm:left-6">
            <span className="flex size-10 items-center justify-center rounded-xl bg-secondary text-primary">
              <Users className="size-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-semibold text-card-foreground">Grupo reducido</p>
              <p className="text-sm text-muted-foreground">Máximo {eventInfo.capacity} personas</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
