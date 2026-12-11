import { Headshot } from './headshot'
import { TeamLogos } from './team-logos'
import { TurtleTake } from './turtle-take'
import Image from 'next/image'
import { commissioner, formatHandicap, scouting, teamHandicap, teams, type Player, type Team } from '@/lib/weekend'

export function Rosters() {
  return (
    <section id="teams" aria-labelledby="teams-heading" className="bg-background">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-12 md:py-16">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col gap-4">
          <p className="font-display text-sm font-semibold uppercase tracking-[0.3em] text-accent">The teams</p>
          <h2
            id="teams-heading"
            className="font-display text-4xl leading-none font-bold uppercase text-balance md:text-5xl"
          >
            Four a side
          </h2>
          <p className="max-w-xl leading-relaxed text-pretty text-muted-foreground">
            The home side from Marin against the visitors from out east. Eight players, two captains, one trophy.
            Tap a player for the scouting report.
          </p>
        </div>
        <a
          href="/players"
          className="self-start shrink-0 rounded-sm bg-primary px-6 py-3 font-display text-base font-bold uppercase tracking-widest text-primary-foreground transition-opacity hover:opacity-90 md:self-end"
        >
          Click to meet players
        </a>
        </div>

        <div className="grid items-stretch gap-6 md:grid-cols-2">
          {teams.map((team) => (
            <TeamRoster key={team.id} team={team} />
          ))}
        </div>

        <CommissionerCard />
      </div>
    </section>
  )
}

function TeamRoster({ team }: { team: Team }) {
  const bar = team.tone === 'accent' ? 'bg-accent text-accent-foreground' : 'bg-primary text-primary-foreground'

  return (
    <article
      aria-labelledby={`${team.id}-heading`}
      className="flex flex-col overflow-hidden rounded-lg border border-border bg-card text-card-foreground"
    >
      <header className={`flex min-h-24 items-center justify-between gap-4 px-6 py-4 ${bar}`}>
        <div className="flex flex-wrap items-center gap-3">
          <TeamLogos team={team} height={32} />
          <h3 id={`${team.id}-heading`} className="font-display text-2xl font-bold uppercase tracking-wider">
            {team.name}
          </h3>
        </div>
        <span className="flex items-baseline gap-2 font-display uppercase">
          <span className="text-xs font-semibold tracking-widest opacity-80">Team HCP</span>
          <span className="text-2xl font-bold tabular-nums">{formatHandicap(teamHandicap(team))}</span>
        </span>
      </header>

      <div className="flex items-center justify-between border-b border-border bg-secondary px-6 py-2 font-display text-xs font-semibold uppercase tracking-widest text-muted-foreground">
        <span>Player</span>
        <span className="pr-9">Index</span>
      </div>

      <ol className="flex flex-1 flex-col">
        {team.players.map((player, index) => (
          <PlayerRow key={player.slug} player={player} team={team} index={index} />
        ))}
      </ol>
    </article>
  )
}

function PlayerRow({ player, team, index }: { player: Player; team: Team; index: number }) {
  const bar = team.tone === 'accent' ? 'bg-accent text-accent-foreground' : 'bg-primary text-primary-foreground'
  const text = team.tone === 'accent' ? 'text-accent' : 'text-primary'
  const dot = team.tone === 'accent' ? 'bg-accent' : 'bg-primary'
  const report = scouting[player.slug]

  return (
    <li className="border-b border-border last:border-b-0">
      <details className="group">
        <summary className="flex cursor-pointer list-none items-center gap-4 px-6 py-4 transition-colors hover:bg-secondary/60 [&::-webkit-details-marker]:hidden">
          <span className={`w-6 font-display text-lg font-bold tabular-nums ${text}`} aria-hidden="true">
            {index + 1}
          </span>
          <Headshot player={player} tone={team.tone} className="size-12 rounded-full" />
          <span className="flex flex-1 flex-col">
            <span className="font-display text-2xl font-semibold uppercase leading-tight">{player.name}</span>
            {(player.note || player.nickname) && (
              <span className="text-sm text-muted-foreground">
                {player.note ?? `“${player.nickname}”`}
              </span>
            )}
          </span>
          {player.captain && (
            <span className={`rounded-sm px-2 py-1 font-display text-xs font-bold uppercase tracking-widest ${bar}`}>
              Captain
            </span>
          )}
          <span className="w-14 text-right font-display text-2xl font-bold tabular-nums">
            <span className="sr-only">Handicap </span>
            {formatHandicap(player.handicap)}
          </span>
          <svg
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="size-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
            aria-hidden="true"
          >
            <path d="M5 8l5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </summary>

        <div className="flex flex-col gap-4 border-t border-border bg-secondary/40 px-6 py-5 sm:pl-16">
          {player.nickname && (
            <p className={`font-display text-lg font-semibold uppercase tracking-wide ${text}`}>
              &ldquo;{player.nickname}&rdquo;
            </p>
          )}
          {report ? (
            <>
              <div className="grid gap-4 sm:grid-cols-2">
                {(
                  [
                    ['Key strengths', report.strengths],
                    ['Weaknesses', report.weaknesses],
                  ] as const
                ).map(([label, items]) => (
                  <div key={label} className="flex flex-col gap-2">
                    <h4 className={`font-display text-sm font-semibold uppercase tracking-widest ${text}`}>{label}</h4>
                    <ul className="flex flex-col gap-2 text-sm leading-relaxed text-pretty text-muted-foreground">
                      {items.map((item) => (
                        <li key={item} className="flex gap-3">
                          <span className={`mt-2 size-1.5 shrink-0 rounded-full ${dot}`} aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <p className="border-t border-border pt-3 text-sm">
                <span className={`font-display text-sm font-semibold uppercase tracking-widest ${text}`}>Pro comp </span>
                <span className="font-semibold">{report.proComp}</span>
              </p>
              <TurtleTake take={report.turtle} textClass={text} />
            </>
          ) : (
            <p className="text-sm italic text-muted-foreground">Scouting report coming soon.</p>
          )}
        </div>
      </details>
    </li>
  )
}

function CommissionerCard() {
  const c = commissioner
  return (
    <article
      aria-labelledby="commissioner-heading"
      className="mx-auto w-full max-w-sm overflow-hidden rounded-lg border-2 border-foreground bg-card text-card-foreground"
    >
      <details className="group">
        <summary className="flex cursor-pointer list-none flex-col items-center gap-3 bg-foreground px-6 py-6 text-center text-background transition-opacity hover:opacity-95 [&::-webkit-details-marker]:hidden">
          <span className="relative size-28 overflow-hidden rounded-full ring-4 ring-background/60">
            <Image src={c.image} alt={c.name} fill sizes="112px" className="object-cover" />
          </span>
          <span className="font-display text-xs font-semibold uppercase tracking-[0.3em] opacity-80">The {c.title}</span>
          <h3 id="commissioner-heading" className="font-display text-4xl font-bold uppercase leading-none">
            {c.name}
          </h3>
          <span className="rounded-sm border border-background/60 px-2 py-1 font-display text-xs font-bold uppercase tracking-widest">
            Neutral · All rulings final
          </span>
          <span className="flex items-center gap-1 font-display text-xs font-semibold uppercase tracking-widest opacity-80">
            Scouting report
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
        </summary>

        <div className="flex flex-col gap-4 px-6 py-5">
          {(
            [
              ['Key strengths', c.strengths],
              ['Weaknesses', c.weaknesses],
            ] as const
          ).map(([label, items]) => (
            <div key={label} className="flex flex-col gap-2">
              <h4 className="font-display text-sm font-semibold uppercase tracking-widest text-foreground">{label}</h4>
              <ul className="flex flex-col gap-2 text-sm leading-relaxed text-pretty text-muted-foreground">
                {items.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-foreground" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <p className="border-t border-border pt-3 text-sm">
            <span className="font-display text-sm font-semibold uppercase tracking-widest text-foreground">Pro comp </span>
            <span className="font-semibold">{c.proComp}</span>
          </p>
        </div>
      </details>
    </article>
  )
}
