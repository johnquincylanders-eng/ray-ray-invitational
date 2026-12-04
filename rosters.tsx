import { Headshot } from './headshot'
import { TeamLogos } from './team-logos'
import { formatHandicap, teamHandicap, teams, type Team } from '@/lib/weekend'

export function Rosters() {
  return (
    <section id="teams" aria-labelledby="teams-heading" className="bg-background">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 py-20 md:py-28">
        <div className="flex flex-col gap-4">
          <p className="font-display text-sm font-semibold uppercase tracking-[0.3em] text-accent">The teams</p>
          <h2
            id="teams-heading"
            className="font-display text-5xl leading-none font-bold uppercase text-balance md:text-6xl"
          >
            Four a side
          </h2>
          <p className="max-w-xl leading-relaxed text-pretty text-muted-foreground">
            The home side from Marin against the visitors from out east. Eight players, two captains, one trophy.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {teams.map((team) => (
            <TeamRoster key={team.id} team={team} />
          ))}
        </div>

        <a
          href="/players"
          className="self-start rounded-sm bg-primary px-6 py-3 font-display text-base font-bold uppercase tracking-widest text-primary-foreground transition-opacity hover:opacity-90"
        >
          Meet the players
        </a>
      </div>
    </section>
  )
}

function TeamRoster({ team }: { team: Team }) {
  const bar = team.tone === 'accent' ? 'bg-accent text-accent-foreground' : 'bg-primary text-primary-foreground'
  const text = team.tone === 'accent' ? 'text-accent' : 'text-primary'

  return (
    <article
      aria-labelledby={`${team.id}-heading`}
      className="overflow-hidden rounded-lg border border-border bg-card text-card-foreground"
    >
      <header className={`flex items-center justify-between px-6 py-4 ${bar}`}>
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
        <span>Index</span>
      </div>

      <ol className="flex flex-col">
        {team.players.map((player, index) => (
          <li
            key={player.name}
            className="flex items-center gap-4 border-b border-border px-6 py-4 last:border-b-0"
          >
            <span className={`w-6 font-display text-lg font-bold tabular-nums ${text}`} aria-hidden="true">
              {index + 1}
            </span>
            <Headshot player={player} tone={team.tone} className="size-12 rounded-full" />
            <span className="flex flex-1 flex-col">
              <span className="font-display text-2xl font-semibold uppercase leading-tight">{player.name}</span>
              {player.note && <span className="text-sm text-muted-foreground">{player.note}</span>}
            </span>
            {player.captain && (
              <span
                className={`rounded-sm px-2 py-1 font-display text-xs font-bold uppercase tracking-widest ${bar}`}
              >
                Captain
              </span>
            )}
            <span className="w-14 text-right font-display text-2xl font-bold tabular-nums">
              <span className="sr-only">Handicap </span>
              {formatHandicap(player.handicap)}
            </span>
          </li>
        ))}
      </ol>
    </article>
  )
}
