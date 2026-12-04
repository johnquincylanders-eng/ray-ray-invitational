import Image from 'next/image'

const venues = [
  {
    name: 'Meadow Club',
    place: 'Fairfax, Marin County',
    when: 'Friday morning',
    image: '/images/meadow-club.png',
    alt: 'Sculpted bunkers and a flagstick on a fairway at Meadow Club, with oak trees and the hills of Mount Tamalpais behind.',
    body: 'Alister MacKenzie’s first design in America, opened in 1927 and tucked into the hills below Mount Tamalpais. Firm fairways, bold greens, and the first two points of the weekend.',
  },
  {
    name: 'Mayacama',
    place: 'Santa Rosa, Sonoma County',
    when: 'Friday evening – Sunday',
    image: '/images/mayacama.png',
    alt: 'A green framed by valley oaks at Mayacama, with vineyard rows on the slopes of the Mayacamas Mountains in late-afternoon light.',
    body: 'A Jack Nicklaus course winding through oak woodland in the Mayacamas Mountains. Home base for the weekend — wine caves, the Rotunda, and the final eight points.',
  },
]

export function Venues() {
  return (
    <section id="venues" aria-labelledby="venues-heading" className="mx-auto max-w-6xl px-6 py-20 md:py-28">
      <div className="flex flex-col gap-12">
        <div className="flex flex-col gap-4">
          <p className="font-display text-sm font-semibold uppercase tracking-[0.3em] text-accent">The venues</p>
          <h2
            id="venues-heading"
            className="font-display text-5xl leading-none font-bold uppercase text-balance md:text-6xl"
          >
            Marin to Sonoma
          </h2>
        </div>

        <div className="grid gap-10 md:grid-cols-2 md:gap-6">
          {venues.map((v) => (
            <article key={v.name} className="flex flex-col gap-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-md border-b-4 border-primary">
                <Image
                  src={v.image}
                  alt={v.alt}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-4xl font-bold uppercase">{v.name}</h3>
                <span className="font-display text-sm font-semibold uppercase tracking-widest text-accent">
                  {v.when}
                </span>
              </div>
              <p className="font-display text-base font-semibold uppercase tracking-widest text-muted-foreground">
                {v.place}
              </p>
              <p className="leading-relaxed text-pretty">{v.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
