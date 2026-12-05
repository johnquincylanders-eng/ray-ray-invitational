import { Headshot } from '@/components/weekend/headshot'
import { TurtleTake } from '@/components/weekend/turtle-take'
import { formatHandicap, scouting, type Player, type Team } from '@/lib/weekend'

export function PlayerCard({ player, team }: { player: Player; team: Team }) {
  const bar = team.tone === 'accent' ? 'bg-accent text-accent-foreground' : 'bg-primary text-primary-foreground'
  const report = scouting[player.slug]
  const dot = team.tone === 'accent' ? 'bg-accent' : 'bg-primary'
  const text = team.tone === 'accent' ? 'text-accent' : 'text-primary'

  return (
    <article
      id={player.slug}
      aria-labelledby={`${player.slug}-name`}
      className="flex flex-col overflow-hidden rounded-lg border border-border bg-card text-card-foreground"
    >
      <div className="relative">
        <Headshot
          player={player}
          tone={team.tone}
          className="aspect-[4/5] w-full"
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          textClassName="text-7xl"
        />
        <div className={`absolute top-0 right-0 flex flex-col items-end px-4 py-3 font-display uppercase ${bar}`}>
          <span className="text-xs font-semibold tracking-widest opacity-80">Index</span>
          <span className="text-3xl leading-none font-bold tabular-nums">{formatHandicap(player.handicap)}</span>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-6">
        <div className="flex flex-col gap-1">
          <span className={`font-display text-xs font-semibold uppercase tracking-widest ${text}`}>
            {team.name}
            {player.captain && ' · Captain'}
          </span>
          <h3 id={`${player.slug}-name`} className="font-display text-3xl leading-none font-bold uppercase">
            {player.name}
          </h3>
          {player.nickname && (
            <p className={`font-display text-lg font-semibold uppercase tracking-wide ${text}`}>
              &ldquo;{player.nickname}&rdquo;
            </p>
          )}
        </div>

        {report ? (
          <div className="flex flex-col gap-4">
            {(
              [
                ['Key strengths', report.strengths],
                ['Weaknesses', report.weaknesses],
              ] as const
            ).map(([label, items]) => (
              <div key={label} className="flex flex-col gap-2">
                <h4 className={`font-display text-sm font-semibold uppercase tracking-widest ${text}`}>{label}</h4>
                <ul className="flex flex-col gap-2 leading-relaxed text-pretty text-muted-foreground">
                  {items.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className={`mt-2.5 size-1.5 shrink-0 rounded-full ${dot}`} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <p className="border-t border-border pt-3 text-sm">
              <span className={`font-display text-sm font-semibold uppercase tracking-widest ${text}`}>Pro comp </span>
              <span className="font-semibold">{report.proComp}</span>
            </p>
            <TurtleTake take={report.turtle} textClass={text} />
          </div>
        ) : player.bullets.length > 0 ? (
          <ul className="flex flex-col gap-2 leading-relaxed text-pretty text-muted-foreground">
            {player.bullets.map((bullet) => (
              <li key={bullet} className="flex gap-3">
                <span className={`mt-2.5 size-1.5 shrink-0 rounded-full ${dot}`} aria-hidden="true" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm italic leading-relaxed text-muted-foreground">Scouting report coming soon.</p>
        )}
      </div>
    </article>
  )
}
