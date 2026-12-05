'use server'

import { revalidatePath } from 'next/cache'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { allMatches, saveResults, type Results, type Winner } from '@/lib/results'

const COOKIE = 'rr_admin'

export async function isAdmin() {
  const pass = process.env.ADMIN_PASSCODE
  if (!pass) return false
  const jar = await cookies()
  return jar.get(COOKIE)?.value === pass
}

export async function saveAction(formData: FormData) {
  const pass = process.env.ADMIN_PASSCODE
  const typed = String(formData.get('passcode') ?? '')
  const jar = await cookies()
  const ok = Boolean(pass) && (typed === pass || jar.get(COOKIE)?.value === pass)
  if (!ok) redirect('/admin?error=passcode')

  // Remember this phone for the weekend so the passcode isn't needed on every save.
  jar.set(COOKIE, pass as string, { httpOnly: true, sameSite: 'lax', secure: true, maxAge: 60 * 60 * 24 * 30, path: '/' })

  const results: Results = {}
  for (const m of allMatches()) {
    const winner = String(formData.get(`w:${m.id}`) ?? '') as Winner | ''
    const score = String(formData.get(`s:${m.id}`) ?? '').trim()
    const legends = String(formData.get(`pl:${m.id}`) ?? '')
    const elite = String(formData.get(`pe:${m.id}`) ?? '')
    const entry = {
      ...(winner ? { winner } : {}),
      ...(score ? { score } : {}),
      ...(legends ? { legends } : {}),
      ...(elite ? { elite } : {}),
    }
    if (Object.keys(entry).length) results[m.id] = entry
  }

  try {
    await saveResults(results)
  } catch {
    redirect('/admin?error=storage')
  }
  revalidatePath('/')
  redirect('/admin?saved=1')
}
