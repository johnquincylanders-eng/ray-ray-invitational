import type { Metadata } from 'next'
import Image from 'next/image'
import { PrintToolbar } from '@/components/print/print-toolbar'
import { EVENT_NAME, formatHandicap, scouting, teamHandicap, teams } from '@/lib/weekend'

export const metadata: Metadata = { title: `Players — ${EVENT_NAME}` }

export default function PrintPlayers() {
  return (
    <div className="min-h-screen bg-muted print:bg-white">
      <style>{`@page { size: letter; margin: 0.35in }`}</style>
      <PrintToolbar title="Players sheet" />
      {teams.map((team, i) => {
        const text = team.tone === 'accent' ? 'text-accent' : 'text-primary'
        const bar = team.tone === 'accent' ? 'bg-accent text-accent-foreground' : 'bg-primary text-primary-foreground'
        return (
          <main
            key={team.id}
            className={`mx-auto my-6 flex w-[8.5in] max-w-full flex-col gap-3 bg-background p-[0.4in] shadow print:my-0 print:w-full print:p-0 print:shadow-none ${i > 0 ? 'print:break-before-page' : ''}`}
          >
            <header className={`flex items-end justify-between gap-4 px-5 py-3 ${bar}`}>
              <h1 className="font-display text-4xl leading-none font-bold uppercase">{team.name}</h1>
              <p className="font-display text-sm font-semibold uppercase tracking-widest">
                Team HCP {formatHandicap(teamHandicap(team))} · {EVENT_NAME}
              </p>
            </header>
            <div className="grid grid-cols-2 gap-3">
              {team.players.map((p) => {
                const r = scouting[p.slug]
                return (
                  <article key={p.slug} className="flex gap-3 break-inside-avoid rounded border border-border bg-card p-3">
                    <div className="relative h-[3in] w-[1.45in] shrink-0 overflow-hidden rounded-sm bg-muted">
                      {p.photo && (
                        <Image
                          src={p.photo}
                          alt={p.name}
                          fill
                          sizes="160px"
                          className="object-cover"
                          style={{ objectPosition: p.photoFocus }}
                        />
                      )}
                    </div>
                    <div className="flex min-w-0 flex-col gap-1">
                      <h2 className="font-display text-2xl leading-none font-bold uppercase">
                        {p.name}
                        {p.captain ? ' (C)' : ''}
                      </h2>
                      <p className={`font-display text-base font-semibold uppercase ${text}`}>
                        “{p.nickname}” · HCP {formatHandicap(p.handicap)}
                      </p>
                      {r && (
                        <div className="flex flex-col gap-1 text-[13px] leading-snug">
                          <div>
                            <b className={`uppercase ${text}`}>Strengths</b>
                            <ul className="list-disc pl-3.5">
                              {r.strengths.map((s) => (
                                <li key={s}>{s}</li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <b className={`uppercase ${text}`}>Weaknesses</b>
                            <ul className="list-disc pl-3.5">
                              {r.weaknesses.map((s) => (
                                <li key={s}>{s}</li>
                              ))}
                            </ul>
                          </div>
                          <p>
                            <b className={`uppercase ${text}`}>Pro comp:</b> {r.proComp}
                          </p>
                        </div>
                      )}
                    </div>
                  </article>
                )
              })}
            </div>
          </main>
        )
      })}
    </div>
  )
}
