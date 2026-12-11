import Image from 'next/image'
import { Countdown } from './countdown'
import { TeamLogos } from './team-logos'
import { EVENT_NAME, pointsToWin, teams, totalPoints, type Team } from '@/lib/weekend'
import { golfGeniusUrl, tally, type Results } from '@/lib/results'

function formatPoints(value: number) {
  return Number.isInteger(value) ? `${value}` : `${Math.floor(value)}½`
}

export function Hero({ results }: { results: Results }) {
  return (
    <header className="relative isolate overflow-hidden bg-primary text-primary-foreground">
      <Image
        src="/images/day-saturday.jpg"
        alt=""
        fill
        priority
        unoptimized
        sizes="100vw"
        className="-z-20 object-cover object-[62%_62%]"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-primary/20 via-primary/25 to-primary/90" aria-hidden="true" />

      <nav
        aria-label="Sections"
        className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5 font-display text-sm font-semibold uppercase tracking-widest"
      >
        <span>{EVENT_NAME}</span>
        <ul className="hidden gap-8 md:flex">
          {[
            ['#teams', 'Teams'],
            ['/players', 'Players'],
            ['#venues', 'Venues'],
            ['#format', 'Format'],
            ['#itinerary', 'Itinerary'],
            ['#villas', 'Villas'],
            ['/print/itinerary', 'Printables'],
          ].map(([href, label]) => (
            <li key={href}>
              <a href={href} className="opacity-80 transition-opacity hover:opacity-100">
                {label}
              </a>
            </li>
          ))}
        </ul>
        <span className="tabular-nums">2027</span>
      </nav>

      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 pt-8 pb-12 md:pt-16 md:pb-16">
        <div className="rise flex flex-col items-center gap-6 text-center">
          <p className="font-display text-base font-semibold uppercase tracking-[0.3em] text-primary-foreground drop-shadow-[0_1px_8px_rgba(0,0,0,0.6)]">
            A 40th birthday golf weekend
          </p>
          <h1 className="font-display text-6xl leading-none font-bold uppercase text-balance drop-shadow-[0_2px_12px_rgba(0,0,0,0.55)] sm:text-7xl md:text-8xl">
            The Ray Ray Cup
          </h1>
          <p className="mx-auto max-w-xl text-lg leading-relaxed text-pretty text-primary-foreground drop-shadow-[0_1px_8px_rgba(0,0,0,0.6)]">
            Eight players. Two teams. Three days of grinding. Welcome to The Ray Ray Cup.
            April 23–25, 2027.
          </p>
        </div>

        <Scoreboard results={results} />
      </div>
    </header>
  )
}

function Scoreboard({ results }: { results: Results }) {
  const [home, away] = teams
  const { points, decided } = tally(results)
  const leaderboard = golfGeniusUrl()
  return (
    <section
      aria-label="Scoreboard"
      className="rise mx-auto w-full max-w-4xl overflow-hidden rounded-lg border border-primary-foreground/20 bg-card text-card-foreground shadow-2xl"
      style={{ animationDelay: '150ms' }}
    >
      <div className="grid grid-cols-[1fr_auto_1fr] items-stretch">
        <TeamPanel team={home} points={points[home.id]} />
        <div className="flex flex-col items-center justify-center gap-1 border-x border-border px-3 py-6 sm:px-10">
          <span className="font-display text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Points
          </span>
          <span className="font-display text-sm font-semibold uppercase tracking-widest">vs</span>
        </div>
        <TeamPanel team={away} points={points[away.id]} />
      </div>

      <dl className="grid grid-cols-3 border-t border-border bg-muted font-display uppercase">
        <div className="flex flex-col gap-1 px-4 py-4 sm:px-6">
          <dt className="text-xs font-semibold tracking-widest text-muted-foreground">Points on offer</dt>
          <dd className="text-3xl font-bold tabular-nums">{totalPoints}</dd>
        </div>
        <div className="flex flex-col gap-1 border-x border-border px-4 py-4 sm:px-6">
          <dt className="text-xs font-semibold tracking-widest text-muted-foreground">To win the trophy</dt>
          <dd className="text-3xl font-bold tabular-nums text-accent">{formatPoints(pointsToWin)}</dd>
        </div>
        <div className="flex flex-col gap-1 px-4 py-4 sm:px-6">
          {decided > 0 ? (
            <>
              <dt className="text-xs font-semibold tracking-widest text-muted-foreground">Matches played</dt>
              <dd className="text-3xl font-bold tabular-nums">
                {decided}
                <span className="text-lg text-muted-foreground">/{totalPoints}</span>
              </dd>
            </>
          ) : (
            <>
              <dt className="text-xs font-semibold tracking-widest text-muted-foreground">Days to first tee</dt>
              <dd className="text-3xl font-bold">
                <Countdown />
              </dd>
            </>
          )}
        </div>
      </dl>
      {leaderboard && (
        <a
          href={leaderboard}
          target="_blank"
          rel="noopener noreferrer"
          className="block border-t border-border bg-primary px-4 py-3 text-center font-display text-sm font-bold uppercase tracking-widest text-primary-foreground transition-opacity hover:opacity-90"
        >
          Live hole-by-hole scoring on Golf Genius →
        </a>
      )}
    </section>
  )
}

function TeamPanel({ team, points }: { team: Team; points: number }) {
  const bar = team.tone === 'accent' ? 'bg-accent' : 'bg-primary'
  const text = team.tone === 'accent' ? 'text-accent' : 'text-primary'
  const captain = team.players.find((p) => p.captain)
  return (
    <div className="flex flex-col">
      <div className={`h-2 ${bar}`} aria-hidden="true" />
      <div className="flex flex-col items-center gap-2 px-3 py-5 text-center sm:py-6">
        <TeamLogos team={team} height={56} />
        <span className={`font-display text-base font-bold uppercase leading-tight tracking-wider text-balance sm:text-2xl ${text}`}>
          {team.name}
        </span>
        <span className="font-display text-5xl font-bold tabular-nums sm:text-7xl">{formatPoints(points)}</span>
        {captain && <span className="text-sm text-muted-foreground">Captain {captain.name}</span>}
      </div>
    </div>
  )
}
