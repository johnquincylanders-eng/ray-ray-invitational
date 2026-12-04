import type { Metadata } from 'next'
import { PlayerCard } from '@/components/players/player-card'
import { SiteFooter } from '@/components/weekend/site-footer'
import { EVENT_NAME, formatHandicap, teamHandicap, teams } from '@/lib/weekend'

export const metadata: Metadata = {
  title: `Meet the Players — ${EVENT_NAME}`,
  description: 'The eight players, their handicaps, and the scouting reports for the Ray Ray Invitational.',
}

export default function PlayersPage() {
  return (
    <>
      <header className="bg-primary text-primary-foreground">
        <nav
          aria-label="Site"
          className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5 font-display text-sm font-semibold uppercase tracking-widest"
        >
          <a href="/" className="transition-opacity hover:opacity-80">
            {EVENT_NAME}
          </a>
          <a href="/#teams" className="opacity-80 transition-opacity hover:opacity-100">
            Back to the weekend
          </a>
        </nav>
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 pt-10 pb-16 md:pt-16 md:pb-20">
          <p className="font-display text-base font-semibold uppercase tracking-[0.3em] text-primary-foreground/80">
            Scouting reports
          </p>
          <h1 className="font-display text-6xl leading-none font-bold uppercase text-balance md:text-8xl">
            Meet the players
          </h1>
        </div>
      </header>

      <main className="bg-background">
        <div className="mx-auto flex max-w-6xl flex-col gap-20 px-6 py-20">
          {teams.map((team) => (
            <section key={team.id} aria-labelledby={`${team.id}-players`} className="flex flex-col gap-8">
              <div className="flex items-end justify-between gap-4 border-b-2 border-foreground pb-4">
                <h2
                  id={`${team.id}-players`}
                  className={`font-display text-4xl leading-none font-bold uppercase md:text-5xl ${team.tone === 'accent' ? 'text-accent' : 'text-primary'}`}
                >
                  {team.name}
                </h2>
                <span className="flex items-baseline gap-2 font-display uppercase">
                  <span className="text-xs font-semibold tracking-widest text-muted-foreground">Team HCP</span>
                  <span className="text-2xl font-bold tabular-nums">{formatHandicap(teamHandicap(team))}</span>
                </span>
              </div>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {team.players.map((player) => (
                  <PlayerCard key={player.slug} player={player} team={team} />
                ))}
              </div>
            </section>
          ))}
        </div>
      </main>

      <SiteFooter />
    </>
  )
}
