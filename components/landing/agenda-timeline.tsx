import { Info } from 'lucide-react'
import { agendaItems } from '@/lib/event-data'

export function AgendaTimeline() {
  return (
    <div className="mt-16 grid gap-10 lg:grid-cols-[1fr_2fr]">
      <div>
        <h3 className="text-2xl font-bold tracking-tight text-foreground">Agenda de la mañana</h3>
        <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
          Bloques claros para que sepas en qué momento aprendes, practicas y te llevas tu material.
        </p>
        <p className="mt-6 flex items-start gap-2 text-sm text-muted-foreground">
          <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <span>Nota: los datos, fechas y horarios de esta página son de ejemplo demostrativo.</span>
        </p>
      </div>

      <ol className="divide-y divide-border rounded-2xl border border-border bg-card">
        {agendaItems.map((item) => (
          <li key={item.time} className="grid gap-2 p-5 sm:grid-cols-[9rem_1fr] sm:gap-6 sm:p-6">
            <time className="text-sm font-semibold tabular-nums text-primary">{item.time}</time>
            <div>
              <h4 className="font-semibold text-foreground">{item.title}</h4>
              <p className="mt-1 text-pretty text-sm leading-relaxed text-muted-foreground">{item.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}
