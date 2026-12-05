import type { Metadata } from 'next'
import { allMatches, getPasscode, getResults, storageConfigured, tally } from '@/lib/results'
import { EVENT_NAME, teams } from '@/lib/weekend'
import { createPasscodeAction, isAdmin, saveAction } from './actions'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: `Post results — ${EVENT_NAME}`,
  robots: { index: false, follow: false },
}

const pts = (n: number) => (Number.isInteger(n) ? `${n}` : `${Math.floor(n)}½`)

export default async function AdminPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}) {
  const params = await searchParams
  const [results, signedIn, passcode] = await Promise.all([getResults(), isAdmin(), getPasscode()])
  const { points } = tally(results)
  const matches = allMatches()
  const sessions = [...new Set(matches.map((m) => `${m.day} · ${m.session}`))]
  const [legends, elite] = teams

  const field =
    'w-full rounded-sm border border-input bg-background px-3 py-2 text-base focus:outline-none focus:ring-2 focus:ring-ring'

  return (
    <main className="mx-auto flex max-w-2xl flex-col gap-6 px-4 py-8">
      <header className="flex flex-col gap-2">
        <a href="/" className="font-display text-sm font-semibold uppercase tracking-widest text-accent">
          ← {EVENT_NAME}
        </a>
        <h1 className="font-display text-4xl font-bold uppercase leading-none">Post results</h1>
        <p className="font-display text-lg font-semibold uppercase tracking-wide">
          <span className="text-primary">{legends.name} {pts(points.legends)}</span>
          <span className="text-muted-foreground"> – </span>
          <span className="text-accent">{pts(points.elite)} {elite.name}</span>
        </p>
      </header>

      {!storageConfigured() && (
        <p className="rounded-sm border border-accent bg-accent/10 p-3 text-sm">
          Results storage isn’t connected yet. In Vercel, open this project → Storage → add Upstash for Redis, then
          redeploy.
        </p>
      )}
      {params.created && (
        <p className="rounded-sm bg-primary p-3 text-sm text-primary-foreground">
          Passcode created. This phone is signed in for 30 days.
        </p>
      )}
      {params.error === 'short' && (
        <p className="rounded-sm bg-accent p-3 text-sm text-accent-foreground">Use at least 4 characters.</p>
      )}
      {params.error === 'mismatch' && (
        <p className="rounded-sm bg-accent p-3 text-sm text-accent-foreground">The two passcodes didn’t match. Try again.</p>
      )}
      {params.saved && <p className="rounded-sm bg-primary p-3 text-sm text-primary-foreground">Saved. The scoreboard is updated.</p>}
      {params.error === 'passcode' && (
        <p className="rounded-sm bg-accent p-3 text-sm text-accent-foreground">Wrong passcode. Nothing was saved.</p>
      )}
      {params.error === 'storage' && (
        <p className="rounded-sm bg-accent p-3 text-sm text-accent-foreground">Couldn’t reach the results storage. Try again.</p>
      )}

      {storageConfigured() && !passcode && (
        <form action={createPasscodeAction} className="flex flex-col gap-3 rounded-md border-2 border-primary bg-card p-4">
          <h2 className="font-display text-2xl font-bold uppercase">Create a passcode</h2>
          <p className="text-sm text-muted-foreground">
            First-time setup. Pick the passcode you and Shane will use to post results.
          </p>
          <label className="flex flex-col gap-1 text-sm">
            Passcode
            <input name="passcode" type="password" autoComplete="new-password" required minLength={4} className={field} />
          </label>
          <label className="flex flex-col gap-1 text-sm">
            Type it again
            <input name="confirm" type="password" autoComplete="new-password" required minLength={4} className={field} />
          </label>
          <button
            type="submit"
            className="rounded-sm bg-primary px-6 py-3 font-display text-lg font-bold uppercase tracking-widest text-primary-foreground"
          >
            Create passcode
          </button>
        </form>
      )}

      {passcode && (
      <form action={saveAction} className="flex flex-col gap-8">
        {sessions.map((label) => (
          <fieldset key={label} className="flex flex-col gap-4">
            <legend className="mb-2 font-display text-xl font-bold uppercase tracking-wide">{label}</legend>
            {matches
              .filter((m) => `${m.day} · ${m.session}` === label)
              .map((m) => {
                const r = results[m.id] ?? {}
                return (
                  <div key={m.id} className="flex flex-col gap-3 rounded-md border border-border bg-card p-4">
                    <p className="font-display text-sm font-semibold uppercase tracking-widest text-muted-foreground">
                      {m.tee}
                      {!m.singles && (
                        <>
                          {' · '}
                          <span className="text-primary">{m.legends}</span> vs <span className="text-accent">{m.elite}</span>
                        </>
                      )}
                    </p>

                    {m.singles && (
                      <div className="grid grid-cols-2 gap-3">
                        <label className="flex flex-col gap-1 text-sm">
                          <span className="text-primary">{legends.name}</span>
                          <select name={`pl:${m.id}`} defaultValue={r.legends ?? ''} className={field}>
                            <option value="">TBD</option>
                            {legends.players.map((p) => (
                              <option key={p.slug} value={p.slug}>
                                {p.name}
                              </option>
                            ))}
                          </select>
                        </label>
                        <label className="flex flex-col gap-1 text-sm">
                          <span className="text-accent">{elite.name}</span>
                          <select name={`pe:${m.id}`} defaultValue={r.elite ?? ''} className={field}>
                            <option value="">TBD</option>
                            {elite.players.map((p) => (
                              <option key={p.slug} value={p.slug}>
                                {p.name}
                              </option>
                            ))}
                          </select>
                        </label>
                      </div>
                    )}

                    <div className="grid grid-cols-[1.4fr_1fr] gap-3">
                      <label className="flex flex-col gap-1 text-sm">
                        Result
                        <select name={`w:${m.id}`} defaultValue={r.winner ?? ''} className={field}>
                          <option value="">Not played yet</option>
                          <option value="legends">{legends.name} won</option>
                          <option value="elite">{elite.name} won</option>
                          <option value="halved">Halved</option>
                        </select>
                      </label>
                      <label className="flex flex-col gap-1 text-sm">
                        Score (optional)
                        <input name={`s:${m.id}`} defaultValue={r.score ?? ''} placeholder="3&2" className={field} />
                      </label>
                    </div>
                  </div>
                )
              })}
          </fieldset>
        ))}

        <div className="sticky bottom-0 flex flex-col gap-3 border-t border-border bg-background py-4">
          {!signedIn && (
            <label className="flex flex-col gap-1 text-sm">
              Passcode
              <input name="passcode" type="password" autoComplete="current-password" required className={field} />
            </label>
          )}
          <button
            type="submit"
            className="rounded-sm bg-primary px-6 py-3 font-display text-lg font-bold uppercase tracking-widest text-primary-foreground"
          >
            Save results
          </button>
        </div>
      </form>
      )}
    </main>
  )
}
