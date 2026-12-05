import Image from 'next/image'
import { days, teams, type Day, type Slot } from '@/lib/weekend'

const lookup = Object.fromEntries(teams.flatMap((t) => t.players.map((p) => [p.slug, { player: p, team: t }])))

export function Itinerary() {
  return (
    <section id="itinerary" aria-labelledby="itinerary-heading" className="border-y border-border bg-secondary">
      <div className="mx-auto flex max-w-5xl flex-col gap-12 px-6 py-20 md:py-28">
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

        <ol className="flex flex-col gap-10">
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
    <li className="overflow-hidden rounded-lg border border-border bg-card shadow-sm">
      <div className="relative isolate flex min-h-64 flex-col justify-end gap-2 px-6 py-5 text-primary-foreground sm:min-h-80 sm:flex-row sm:items-end sm:justify-between">
        <Image
          src={day.image.src}
          alt={day.image.alt}
          fill
          sizes="(min-width: 1024px) 1024px, 100vw"
          className="-z-20 object-cover"
          style={{ objectPosition: day.image.position }}
        />
        <div
          className="absolute inset-0 -z-10 bg-gradient-to-t from-primary/90 via-primary/10 to-transparent"
          aria-hidden="true"
        />
        <div className="flex items-baseline gap-4">
          <h3 className="font-display text-4xl font-bold uppercase leading-none drop-shadow-[0_1px_6px_rgba(0,0,0,0.5)]">
            {day.weekday}
          </h3>
          <span className="font-display text-xl font-semibold uppercase tracking-wide text-primary-foreground/90">
            {day.date}
          </span>
        </div>
        <p className="font-display text-sm font-semibold uppercase tracking-widest text-primary-foreground/90">
          Round {round} · {day.venue}
        </p>
      </div>

      <ol className="relative mx-6 my-8 border-l-2 border-border sm:mx-10 sm:my-10">
        {day.slots.map((slot) => (
          <SlotItem key={slot.time} slot={slot} />
        ))}
      </ol>
    </li>
  )
}

function SlotItem({ slot }: { slot: Slot }) {
  return (
    <li className="relative flex flex-col gap-3 pb-10 pl-8 last:pb-0 sm:pl-10">
      <span
        className="absolute top-1.5 -left-[9px] size-4 rounded-full border-4 border-card bg-accent"
        aria-hidden="true"
      />
      <div className="flex flex-wrap items-center gap-3">
        <span className="font-display text-sm font-semibold uppercase tracking-widest text-muted-foreground">
          {slot.time}
          {slot.clock ? ` · ${slot.clock}` : ''}
        </span>
        {slot.points ? (
          <span className="rounded-sm bg-accent px-2 py-0.5 font-display text-xs font-bold uppercase tracking-wider text-accent-foreground">
            {slot.points} pts
          </span>
        ) : null}
      </div>
      <h4 className="font-display text-3xl font-bold uppercase leading-tight">{slot.title}</h4>
      <p className="max-w-2xl leading-relaxed text-muted-foreground">{slot.detail}</p>

      {slot.matches && (
        <ul className="mt-2 flex max-w-2xl flex-col gap-4">
          {slot.matches.map((m) => (
            <li key={m.tee} className="overflow-hidden rounded-md border border-border bg-background">
              <details className="group">
                <summary className="cursor-pointer list-none p-4 transition-colors hover:bg-secondary/60 [&::-webkit-details-marker]:hidden">
                  <p className="mb-3 flex items-center justify-between font-display text-xs font-semibold uppercase tracking-widest text-accent">
                    <span>Tee time · {m.tee}</span>
                    <span className="flex items-center gap-1 text-muted-foreground">
                      Match preview
                      <svg
                        viewBox="0 0 20 20"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        className="size-4 transition-transform group-open:rotate-180"
                        aria-hidden="true"
                      >
                        <path d="M5 8l5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </p>
                  <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
                    <Side ids={m.legendsIds} label={m.legends} />
                    <span className="font-display text-sm font-semibold uppercase tracking-widest text-muted-foreground">
                      vs
                    </span>
                    <Side ids={m.eliteIds} label={m.elite} />
                  </div>
                </summary>
                <div className="border-t border-border bg-secondary/40 px-5 py-4">
                  <h5 className="mb-2 font-display text-sm font-semibold uppercase tracking-widest text-accent">
                    Match preview
                  </h5>
                  {m.preview ? (
                    <p className="leading-relaxed text-pretty">{m.preview}</p>
                  ) : (
                    <p className="text-sm italic text-muted-foreground">Preview coming soon.</p>
                  )}
                </div>
              </details>
            </li>
          ))}
        </ul>
      )}

      {slot.image && (
        <div className="relative mt-2 aspect-[16/9] max-w-2xl overflow-hidden rounded-md border border-border">
          <Image
            src={slot.image.src}
            alt={slot.image.alt}
            fill
            sizes="(min-width: 768px) 672px, 100vw"
            className="object-cover"
            style={{ objectPosition: slot.image.position }}
          />
        </div>
      )}
    </li>
  )
}

function Side({ ids, label }: { ids: string[]; label: string }) {
  const tone = lookup[ids[0]].team.tone
  const ring = tone === 'accent' ? 'ring-accent' : 'ring-primary'
  const text = tone === 'accent' ? 'text-accent' : 'text-primary'
  return (
    <div className="flex flex-col items-center gap-2 text-center">
      <div className="flex -space-x-3">
        {ids.map((id) => {
          const { player } = lookup[id]
          return (
            <span
              key={id}
              className={`relative size-14 overflow-hidden rounded-full bg-muted ring-2 ${ring} sm:size-16`}
            >
              {player.photo && (
                <Image
                  src={player.photo}
                  alt={player.name}
                  fill
                  sizes="64px"
                  className="object-cover"
                  style={{ objectPosition: player.photoFocus }}
                />
              )}
            </span>
          )
        })}
      </div>
      <span className={`font-display text-lg font-bold uppercase leading-tight ${text}`}>{label}</span>
    </div>
  )
}
