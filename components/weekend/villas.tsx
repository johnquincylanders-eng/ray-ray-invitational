import Image from 'next/image'

const photos = [
  { src: '/images/mayacama-olives.jpg', alt: 'A path lined with old olive trees in golden light at Mayacama' },
  { src: '/images/villa-patio.jpg', alt: 'A shaded villa terrace with lounge seating among the oaks at Mayacama' },
  { src: '/images/villa-living.jpg', alt: 'A villa living and dining area with a stone fireplace opening onto the terrace' },
  { src: '/images/villa-bedroom.jpg', alt: 'A villa bedroom with French doors opening onto a balcony' },
]

export function Villas() {
  return (
    <section id="villas" aria-labelledby="villas-heading" className="mx-auto max-w-6xl px-6 py-20 md:py-28">
      <div className="flex flex-col gap-4">
        <p className="font-display text-sm font-semibold uppercase tracking-[0.3em] text-accent">Where we’re staying</p>
        <h2 id="villas-heading" className="font-display text-5xl leading-none font-bold uppercase text-balance md:text-6xl">
          The villas
        </h2>
        <p className="max-w-2xl leading-relaxed text-pretty text-muted-foreground">
          Two four-bedroom villas at Mayacama for the whole weekend, so every player gets a room of his own.
        </p>
      </div>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {photos.map((p) => (
          <div key={p.src} className="relative aspect-[4/3] overflow-hidden rounded-lg border border-border">
            <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
          </div>
        ))}
      </div>
    </section>
  )
}
