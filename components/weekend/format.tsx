import { sessions, totalPoints } from '@/lib/weekend'

const formats = [
  {
    name: 'Fourball',
    body: 'Two-on-two. Everyone plays their own ball and the lower score of each pair wins the hole.',
  },
  {
    name: '2-Man Scramble',
    body: 'Both partners tee off, pick the best shot, and both play from there until the ball is holed.',
  },
  {
    name: 'Singles',
    body: 'One-on-one, head to head. All four matches go out Sunday morning with the trophy on the line.',
  },
]

export function Format() {
  return (
    <section id="format" aria-labelledby="format-heading" className="mx-auto max-w-6xl px-6 py-12 md:py-16">
      <div className="grid gap-12 md:grid-cols-[1fr_1.2fr] md:gap-10">
        <div className="flex flex-col gap-6">
          <p className="font-display text-sm font-semibold uppercase tracking-[0.3em] text-accent">The format</p>
          <h2
            id="format-heading"
            className="font-display text-4xl leading-none font-bold uppercase text-balance md:text-5xl"
          >
            Every match is worth a point
          </h2>
          <p className="leading-relaxed text-pretty text-muted-foreground">
            Win your match, earn your team a point. Halve it and each side takes a half. {totalPoints}{' '}
            points across four sessions — the first team past the halfway mark takes home the Ray Ray.
          </p>
          <ul className="flex flex-col gap-4 border-t border-border pt-5">
            {formats.map((f) => (
              <li key={f.name} className="flex flex-col gap-1">
                <h3 className="font-display text-xl font-bold uppercase tracking-wide">{f.name}</h3>
                <p className="leading-relaxed text-muted-foreground">{f.body}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="self-start overflow-hidden rounded-lg border border-border bg-card">
          <table className="w-full border-collapse text-left">
            <caption className="sr-only">Points available by session</caption>
            <thead className="bg-primary font-display text-xs uppercase tracking-widest text-primary-foreground">
              <tr>
                <th scope="col" className="px-5 py-3 font-semibold">
                  Session
                </th>
                <th scope="col" className="px-5 py-3 font-semibold">
                  When
                </th>
                <th scope="col" className="px-5 py-3 text-right font-semibold">
                  Pts
                </th>
              </tr>
            </thead>
            <tbody>
              {sessions.map((s) => (
                <tr key={`${s.day}-${s.time}`} className="border-t border-border">
                  <th scope="row" className="px-5 py-3 font-display text-lg font-bold uppercase tracking-wide">
                    {s.title}
                  </th>
                  <td className="px-5 py-3 text-muted-foreground">
                    {s.day} {s.time.toLowerCase()}
                  </td>
                  <td className="px-5 py-3 text-right font-display text-2xl font-bold tabular-nums">{s.points}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t-2 border-foreground bg-muted">
                <th scope="row" colSpan={2} className="px-5 py-3 font-display text-lg font-bold uppercase tracking-wide">
                  Total
                </th>
                <td className="px-5 py-3 text-right font-display text-2xl font-bold tabular-nums text-accent">
                  {totalPoints}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </section>
  )
}
