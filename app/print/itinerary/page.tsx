import type { Metadata } from 'next'
import { PrintToolbar } from '@/components/print/print-toolbar'
import { EVENT_NAME, days, pointsToWin, teams, totalPoints } from '@/lib/weekend'

export const metadata: Metadata = { title: `Itinerary — ${EVENT_NAME}` }

const pts = (n: number) => (Number.isInteger(n) ? `${n}` : `${Math.floor(n)}½`)

export default function PrintItinerary() {
  return (
    <div className="min-h-screen bg-muted print:bg-white">
      <style>{`@page { size: letter; margin: 0.35in }`}</style>
      <PrintToolbar title="One-page itinerary" />
      <main className="mx-auto my-6 flex w-[8.5in] max-w-full flex-col gap-4 bg-background p-[0.4in] shadow print:my-0 print:w-full print:p-0 print:shadow-none">
        <header className="flex items-end justify-between bg-primary px-6 py-5 text-primary-foreground">
          <div>
            <p className="font-display text-xs font-semibold uppercase tracking-[0.3em] opacity-80">John’s 40th · April 23–25, 2027</p>
            <h1 className="font-display text-5xl leading-none font-bold uppercase">{EVENT_NAME}</h1>
          </div>
          <p className="text-right font-display text-sm font-semibold uppercase tracking-widest opacity-90">
            Meadow Club
            <br />
            &amp; Mayacama
          </p>
        </header>

        <div className="grid grid-cols-3 gap-5">
          {days.map((day) => (
            <section key={day.id} className="flex flex-col gap-3">
              <div className="border-b-2 border-accent pb-1">
                <h2 className="font-display text-2xl font-bold uppercase leading-none">
                  {day.weekday} <span className="text-base font-semibold text-muted-foreground">{day.date}</span>
                </h2>
                <p className="text-xs text-muted-foreground">{day.venue}</p>
              </div>
              {day.slots.map((slot) => (
                <div key={slot.time} className="flex flex-col gap-0.5 break-inside-avoid">
                  <span className="font-display text-xs font-semibold uppercase tracking-widest text-accent">
                    {slot.time}
                    {slot.clock ? ` · ${slot.clock}` : ''}
                    {slot.points ? ` · ${slot.points} pts` : ''}
                  </span>
                  <span className="font-display text-base font-bold uppercase leading-tight">{slot.title}</span>
                  {slot.matches && (
                    <ul className="mt-1 flex flex-col gap-1.5 text-[13px] leading-tight">
                      {slot.matches.map((m, i) => (
                        <li key={`${m.tee}-${i}`}>
                          <span className="font-semibold text-accent">{m.tee}</span>
                          <br />
                          <span className="font-semibold text-primary">{m.legends}</span>
                          <span className="text-muted-foreground"> vs </span>
                          <span className="font-semibold text-accent">{m.elite}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {!slot.matches && <span className="text-[13px] leading-tight text-muted-foreground">{slot.detail}</span>}
                </div>
              ))}
            </section>
          ))}
        </div>

        <section className="rounded border border-border bg-card p-4">
          <h2 className="font-display text-lg font-bold uppercase">How the cup is scored</h2>
          <p className="mt-1 text-xs leading-relaxed">
            <b>1 point per match.</b> A halved match is ½ point each. {totalPoints} points available; {pts(pointsToWin)} wins the
            cup. Fri: 2 fourball · Sat AM: 2 fourball · Sat PM: 2 scramble · Sun: 4 singles (matchups set by the captains
            Saturday night).
          </p>
        </section>

        <div className="grid grid-cols-2 gap-4">
          {teams.map((team) => (
            <section
              key={team.id}
              className={`rounded border p-4 ${team.tone === 'accent' ? 'border-accent' : 'border-primary'}`}
            >
              <h3
                className={`font-display text-xl font-bold uppercase ${team.tone === 'accent' ? 'text-accent' : 'text-primary'}`}
              >
                {team.name}
              </h3>
              <p className="mt-1 text-sm leading-snug">
                {team.players
                  .map((p) => `${p.slug === 'andrew-balshi' ? 'Balshi' : p.name.split(' ')[0]}${p.captain ? ' (C)' : ''}`)
                  .join(' · ')}
              </p>
            </section>
          ))}
        </div>
      </main>
    </div>
  )
}
