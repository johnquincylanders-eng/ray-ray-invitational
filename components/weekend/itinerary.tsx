import Image from 'next/image'
import { days, type Day } from '@/lib/weekend'

export function Itinerary() {
  return (
    <section id="itinerary" aria-labelledby="itinerary-heading" className="border-y border-border bg-secondary">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 py-20 md:py-28">
        <div className="flex flex-col gap-4">
          <p className="font-display text-sm font-semibold uppercase tracking-[0.3em] text-accent">Itinerary</p>
          <h2
            id="itinerary-heading"
            className="font-display text-5xl leading-none font-bold uppercase text-balance md:text-6xl"
          >
            Three days, front to back
          </h2>
          <p className="flex flex-wrap gap-x-6 gap-y-2 font-display text-sm font-semibold uppercase tracking-widest">
            <a href="/print/itinerary" className="text-accent underline underline-offset-4">
              Printable itinerary (PDF)
            </a>
            <a href="/print/players" className="text-accent underline underline-offset-4">
              Printable players sheet (PDF)
            </a>
          </p>
        </div>

        <ol className="flex flex-col gap-8">
          {days.map((day, i) => (
            <DayCard key={day.id} day={day} round={i + 1} />
          ))}
        </ol>
      </div>
    </section>
  )
}

function DayCard({ day, round }: { day: Day; round: number }) {
  return (
    <li className="overflow-hidden rounded-lg border border-border bg-card">
      <div className="relative isolate flex min-h-56 flex-col justify-end gap-2 px-6 py-5 text-primary-foreground sm:min-h-72 sm:flex-row sm:items-end sm:justify-between">
        <div className="absolute inset-0 -z-20 grid" style={{ gridTemplateColumns: day.image2 ? '1fr 1fr' : '1fr' }}>
          {[day.image, day.image2].filter(Boolean).map((img) => (
            <div key={img!.src} className="relative">
              <Image
                src={img!.src}
                alt={img!.alt}
                fill
                sizes={day.image2 ? '(min-width: 1152px) 576px, 50vw' : '(min-width: 1152px) 1152px, 100vw'}
                className="object-cover"
              />
            </div>
          ))}
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-primary via-primary/40 to-transparent" aria-hidden="true" />
        <div className="flex items-baseline gap-4">
          <h3 className="font-display text-4xl font-bold uppercase leading-none">{day.weekday}</h3>
          <span className="font-display text-xl font-semibold uppercase tracking-wide text-primary-foreground/75">
            {day.date}
          </span>
        </div>
        <p className="font-display text-sm font-semibold uppercase tracking-widest text-primary-foreground/75">
          Round {round} · {day.venue}
        </p>
      </div>

      <div className={`grid sm:grid-cols-2 ${day.slots.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'}`}>
        {day.slots.map((slot) => (
          <article
            key={slot.time}
            className="flex flex-col gap-3 border-t border-border p-6 sm:border-l sm:first:border-l-0 lg:border-t-0"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-display text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                {slot.clock ? `${slot.time} · ${slot.clock}` : slot.time}
              </span>
              {slot.points ? (
                <span className="rounded-sm bg-accent px-2 py-0.5 font-display text-xs font-bold uppercase tracking-wider text-accent-foreground">
                  {slot.points} pts
                </span>
              ) : null}
            </div>
            <h4 className="font-display text-2xl font-bold uppercase leading-tight">{slot.title}</h4>
            <p className="leading-relaxed text-muted-foreground">{slot.detail}</p>
            {slot.matches && (
              <ul className="mt-1 flex flex-col gap-3 border-t border-border pt-3">
                {slot.matches.map((m) => (
                  <li key={m.tee} className="flex flex-col gap-0.5">
                    <span className="font-display text-xs font-semibold uppercase tracking-widest text-accent">
                      {m.tee}
                    </span>
                    <span className="font-semibold text-primary">{m.legends}</span>
                    <span className="text-xs uppercase tracking-widest text-muted-foreground">vs</span>
                    <span className="font-semibold text-accent">{m.elite}</span>
                  </li>
                ))}
              </ul>
            )}
          </article>
        ))}
      </div>
    </li>
  )
}
