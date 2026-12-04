import Image from 'next/image'
import type { Player, Team } from '@/lib/weekend'

const initials = (name: string) =>
  name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

export function Headshot({
  player,
  tone,
  className = 'size-12',
  sizes = '48px',
  textClassName = 'text-lg',
}: {
  player: Player
  tone: Team['tone']
  className?: string
  sizes?: string
  textClassName?: string
}) {
  const fallback = tone === 'accent' ? 'bg-accent text-accent-foreground' : 'bg-primary text-primary-foreground'

  return (
    <span className={`relative flex shrink-0 items-center justify-center overflow-hidden ${fallback} ${className}`}>
      {player.photo ? (
        <Image src={player.photo} alt={`Headshot of ${player.name}`} fill
          sizes={sizes}
          className="object-cover"
          style={{ objectPosition: player.photoFocus ?? '50% 30%' }}
        />
      ) : (
        <span className={`font-display font-bold tracking-wider ${textClassName}`} aria-hidden="true">
          {initials(player.name)}
        </span>
      )}
    </span>
  )
}
