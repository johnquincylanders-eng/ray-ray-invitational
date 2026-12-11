import Image from 'next/image'
import type { Team } from '@/lib/weekend'

/** Team crest(s) on a chip that keeps every logo legible on any background. */
export function TeamLogos({ team, height = 40 }: { team: Team; height?: number }) {
  const h = Math.round(height * 1.5)
  const chip =
    team.tone === 'accent'
      ? 'bg-accent ring-2 ring-accent-foreground/40'
      : 'bg-primary ring-2 ring-primary-foreground/40'
  return (
    <span
      className={`inline-flex items-center gap-3 rounded-full p-1.5 ${chip}`}
    >
      {team.logos.map((logo) => (
        <Image
          key={logo.src}
          src={logo.src}
          alt={logo.alt}
          width={Math.round(h * 1.6)}
          height={h}
          style={{ height: h, width: 'auto' }}
          unoptimized
          className="rounded-full object-cover"
        />
      ))}
    </span>
  )
}
