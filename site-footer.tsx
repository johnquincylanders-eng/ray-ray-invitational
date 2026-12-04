import Image from 'next/image'
import { EVENT_NAME } from '@/lib/weekend'

export function SiteFooter() {
  return (
    <footer className="relative isolate overflow-hidden bg-foreground text-background">
      <Image
        src="/images/wine-cave.jpg"
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover object-[50%_65%]"
      />
      <div className="absolute inset-0 -z-10 bg-foreground/75" aria-hidden="true" />
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-24 md:flex-row md:items-end md:justify-between md:py-32">
        <div className="flex flex-col gap-3">
          <p className="font-display text-sm font-semibold uppercase tracking-[0.3em] text-background/80">
            {EVENT_NAME}
          </p>
          <p className="font-display text-5xl font-bold uppercase leading-none md:text-6xl">See you on the first tee</p>
          <p className="leading-relaxed text-background/80">
            Forty years in the making. Pack the rain gear, bring your A-game.
          </p>
        </div>
        <p className="font-display text-sm font-semibold uppercase tracking-widest text-background/80">
          April 23–25, 2027 · Meadow Club & Mayacama
        </p>
      </div>
    </footer>
  )
}
