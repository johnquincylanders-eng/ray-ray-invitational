import { days, teams, type Team } from '@/lib/weekend'

/**
 * Live results for the weekend, kept in an Upstash Redis database that is
 * connected to the Vercel project (Vercel → Storage → Upstash for Redis).
 * No extra npm package is needed: Upstash is reached over its REST API.
 */

export type Winner = Team['id'] | 'halved'

export type MatchResult = {
  winner?: Winner
  /** Optional margin, e.g. "3&2" or "1 up". */
  score?: string
  /** Singles only: the players the captains picked. */
  legends?: string
  elite?: string
}

export type Results = Record<string, MatchResult>

const KEY = 'ray-ray-results'

const env = () => ({
  url: process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL,
  token: process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN,
})

export const storageConfigured = () => {
  const { url, token } = env()
  return Boolean(url && token)
}

export async function getResults(): Promise<Results> {
  const { url, token } = env()
  if (!url || !token) return {}
  try {
    const res = await fetch(`${url}/get/${KEY}`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: 'no-store',
    })
    if (!res.ok) return {}
    const body = (await res.json()) as { result: string | null }
    return body.result ? (JSON.parse(body.result) as Results) : {}
  } catch {
    return {}
  }
}

export async function saveResults(results: Results) {
  const { url, token } = env()
  if (!url || !token) throw new Error('Results storage is not connected yet.')
  const res = await fetch(`${url}/set/${KEY}`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify(results),
    cache: 'no-store',
  })
  if (!res.ok) throw new Error(`Could not save results (${res.status}).`)
}

const PASS_KEY = 'ray-ray-passcode'

/** The admin passcode: the ADMIN_PASSCODE setting in Vercel if present, otherwise one created on /admin. */
export async function getPasscode(): Promise<string | null> {
  if (process.env.ADMIN_PASSCODE) return process.env.ADMIN_PASSCODE
  const { url, token } = env()
  if (!url || !token) return null
  try {
    const res = await fetch(`${url}/get/${PASS_KEY}`, { headers: { Authorization: `Bearer ${token}` }, cache: 'no-store' })
    if (!res.ok) return null
    const body = (await res.json()) as { result: string | null }
    return body.result || null
  } catch {
    return null
  }
}

export async function setPasscode(passcode: string) {
  const { url, token } = env()
  if (!url || !token) throw new Error('Results storage is not connected yet.')
  const res = await fetch(`${url}/set/${PASS_KEY}`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: passcode,
    cache: 'no-store',
  })
  if (!res.ok) throw new Error(`Could not save passcode (${res.status}).`)
}

/** Stable id for each match: day, session and position in that session. */
export const matchId = (dayId: string, slotTime: string, index: number) =>
  `${dayId}-${slotTime.toLowerCase()}-${index + 1}`

export type MatchRef = {
  id: string
  day: string
  session: string
  tee: string
  legends: string
  elite: string
  singles: boolean
}

export const allMatches = (): MatchRef[] =>
  days.flatMap((day) =>
    day.slots.flatMap((slot) =>
      (slot.matches ?? []).map((m, i) => ({
        id: matchId(day.id, slot.time, i),
        day: day.weekday,
        session: slot.title,
        tee: m.tee,
        legends: m.legends,
        elite: m.elite,
        singles: m.legendsIds.length === 0 && m.eliteIds.length === 0,
      })),
    ),
  )

/** Points per team: 1 for a win, ½ each for a halve. */
export function tally(results: Results) {
  const points: Record<Team['id'], number> = { legends: 0, elite: 0 }
  let decided = 0
  for (const { id } of allMatches()) {
    const w = results[id]?.winner
    if (!w) continue
    decided++
    if (w === 'halved') {
      points.legends += 0.5
      points.elite += 0.5
    } else {
      points[w] += 1
    }
  }
  return { points, decided }
}

export const teamName = (id: Team['id']) => teams.find((t) => t.id === id)?.name ?? id

/** Optional link to a Golf Genius leaderboard, set in Vercel as GOLF_GENIUS_URL. */
export const golfGeniusUrl = () => process.env.GOLF_GENIUS_URL || null
