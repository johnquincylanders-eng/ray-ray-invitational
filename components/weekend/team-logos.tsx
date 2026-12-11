import Image from 'next/image'
import type { Team } from '@/lib/weekend'

/** Team crest(s) on a chip that keeps every logo legible on any background. */
export function TeamLogos({ team, height = 40 }: { team: Team; height?: number }) {
  const dark = team.id === 'legends' // the Bald Eagles mark is light, so it sits on green
  const h = Math.round(height * 1.5)
  return (
    <span
      className={`inline-flex items-center gap-3 rounded-md px-3 py-1.5 ${
        dark ? 'bg-primary ring-1 ring-primary-foreground/30' : 'bg-white ring-1 ring-border'
      }`}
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
          className="object-contain"
        />
      ))}
    </span>
  )
}
