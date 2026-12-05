import Image from 'next/image'

/** Turtle's one-or-two-sentence verdict on a player, shown under the pro comp. */
export function TurtleTake({ take, textClass }: { take?: string; textClass: string }) {
  return (
    <div className="flex items-start gap-3 border-t border-border pt-3">
      <span className="relative size-12 shrink-0 overflow-hidden rounded-full ring-2 ring-border">
        <Image src="/images/turtle.jpg" alt="Turtle" fill sizes="48px" className="object-cover" />
      </span>
      <div className="flex min-w-0 flex-col gap-1">
        <h4 className={`font-display text-sm font-semibold uppercase tracking-widest ${textClass}`}>Turtle’s Take</h4>
        {take ? (
          <p className="text-sm leading-relaxed text-pretty">{take}</p>
        ) : (
          <p className="text-sm italic leading-relaxed text-muted-foreground">Turtle is still thinking it over.</p>
        )}
      </div>
    </div>
  )
}
