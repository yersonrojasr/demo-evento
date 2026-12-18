import { Camera, FileDown, Smartphone, Users } from 'lucide-react'
import { AgendaTimeline } from '@/components/landing/agenda-timeline'

const highlights = [
  {
    icon: Camera,
    title: 'Composición y luz natural',
    description: 'Encuadra y aprovecha la luz de una ventana para que tus productos se vean nítidos y apetecibles.',
  },
  {
    icon: Smartphone,
    title: 'Edición rápida en apps gratuitas',
    description: 'Ajusta color, recorte y textos en minutos con herramientas que ya tienes en tu teléfono.',
  },
  {
    icon: Users,
    title: 'Práctica guiada con tu celular',
    description: 'Practicas con tu propio equipo y recibes retroalimentación personalizada en cada ejercicio.',
  },
  {
    icon: FileDown,
    title: 'Guía resumen descargable',
    description: 'Material de apoyo con checklist, ajustes recomendados y apps sugeridas para llevar a casa.',
  },
]

export function HighlightsSection() {
  return (
    <section id="que-incluye" className="scroll-mt-20 bg-muted py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Qué incluye el taller
          </h2>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
            Cuatro beneficios clave para que salgas con fotos listas para publicar y una rutina de edición que puedes
            repetir sin equipo profesional.
          </p>
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map(({ icon: Icon, title, description }) => (
            <li
              key={title}
              className="flex flex-col rounded-2xl border border-border bg-card p-6 transition-shadow hover:shadow-md"
            >
              <span className="flex size-11 items-center justify-center rounded-xl bg-secondary text-primary">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-lg font-semibold text-foreground">{title}</h3>
              <p className="mt-2 text-pretty leading-relaxed text-muted-foreground">{description}</p>
            </li>
          ))}
        </ul>

        <AgendaTimeline />
      </div>
    </section>
  )
}
