import Image from 'next/image'
import { days, teams, type Day, type Slot, type Team } from '@/lib/weekend'
import { matchId, teamName, type Results } from '@/lib/results'

const lookup = Object.fromEntries(teams.flatMap((t) => t.players.map((p) => [p.slug, { player: p, team: t }])))
const teamTone = Object.fromEntries(teams.map((t) => [t.id, t.tone])) as Record<Team['id'], Team['tone']>
const shortName = (slug: string) => (slug === 'andrew-balshi' ? 'Balshi' : lookup[slug]?.player.name.split(' ')[0] ?? 'TBD')

export function Itinerary({ results }: { results: Results }) {
  return (
    <section id="itinerary" aria-labelledby="itinerary-heading" className="border-y border-border bg-secondary">
      <div className="mx-auto flex max-w-5xl flex-col gap-8 px-6 py-12 md:py-16">
        <div className="flex flex-col gap-4">
          <p className="font-display text-sm font-semibold uppercase tracking-[0.3em] text-accent">Itinerary</p>
          <h2
            id="itinerary-heading"
            className="font-display text-4xl leading-none font-bold uppercase text-balance md:text-5xl"
          >
            Three days, let’s ride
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

        <ol className="flex flex-col gap-6">
          {days.map((day, i) => (
            <DayCard key={day.id} day={day} round={i + 1} results={results} />
          ))}
        </ol>
      </div>
    </section>
  )
}

function DayCard({ day, round, results }: { day: Day; round: number; results: Results }) {
  return (
    <li className="overflow-hidden rounded-lg border border-border bg-card shadow-sm">
      <div className="relative isolate flex min-h-44 flex-col justify-end gap-2 px-6 py-5 text-primary-foreground sm:min-h-56 sm:flex-row sm:items-end sm:justify-between">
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

      <ol className="relative mx-6 my-6 border-l-2 border-border sm:mx-10 sm:my-8">
        {day.slots.map((slot) => (
          <SlotItem key={slot.time} slot={slot} dayId={day.id} results={results} />
        ))}
      </ol>
    </li>
  )
}

function SlotItem({ slot, dayId, results }: { slot: Slot; dayId: string; results: Results }) {
  return (
    <li className="relative flex flex-col gap-3 pb-7 pl-8 last:pb-0 sm:pl-10">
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
      <h4 className="font-display text-2xl font-bold uppercase leading-tight">{slot.title}</h4>
      <p className="max-w-2xl leading-relaxed text-muted-foreground">{slot.detail}</p>

      {slot.matches && (
        <ul className="mt-2 flex max-w-2xl flex-col gap-4">
          {slot.matches.map((m, i) => {
            const r = results[matchId(dayId, slot.time, i)]
            const legendsIds = r?.legends ? [r.legends] : m.legendsIds
            const eliteIds = r?.elite ? [r.elite] : m.eliteIds
            const legendsLabel = r?.legends ? shortName(r.legends) : m.legends
            const eliteLabel = r?.elite ? shortName(r.elite) : m.elite
            return (
            <li key={`${m.tee}-${i}`} className="overflow-hidden rounded-md border border-border bg-background">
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
                    <Side ids={legendsIds} label={legendsLabel} tone={teamTone.legends} />
                    <span className="font-display text-sm font-semibold uppercase tracking-widest text-muted-foreground">
                      vs
                    </span>
                    <Side ids={eliteIds} label={eliteLabel} tone={teamTone.elite} />
                  </div>
                  {r?.winner && (
                    <p
                      className={`mt-3 rounded-sm px-3 py-2 text-center font-display text-sm font-bold uppercase tracking-widest ${
                        r.winner === 'halved'
                          ? 'bg-muted text-foreground'
                          : r.winner === 'elite'
                            ? 'bg-accent text-accent-foreground'
                            : 'bg-primary text-primary-foreground'
                      }`}
                    >
                      {r.winner === 'halved' ? 'Halved' : `${teamName(r.winner)} win`}
                      {r.score ? ` · ${r.score}` : ''}
                    </p>
                  )}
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
            )
          })}
        </ul>
      )}

      {slot.image && (
        <div className="relative mt-2 aspect-[16/9] max-w-xl overflow-hidden rounded-md border border-border">
          <Image
            src={slot.image.src}
            alt={slot.image.alt}
            fill
            sizes="(min-width: 768px) 576px, 100vw"
            className="object-cover"
            style={{ objectPosition: slot.image.position }}
          />
        </div>
      )}
    </li>
  )
}

function Side({ ids, label, tone }: { ids: string[]; label: string; tone: Team['tone'] }) {
  const ring = tone === 'accent' ? 'ring-accent' : 'ring-primary'
  const text = tone === 'accent' ? 'text-accent' : 'text-primary'
  return (
    <div className="flex flex-col items-center gap-2 text-center">
      <div className="flex -space-x-3">
        {ids.length === 0 && (
          <span
            className={`flex size-14 items-center justify-center rounded-full bg-muted ring-2 ${ring} sm:size-16`}
            aria-label="Player to be decided"
          >
            <span className={`font-display text-3xl font-bold ${text}`} aria-hidden="true">
              ?
            </span>
          </span>
        )}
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
