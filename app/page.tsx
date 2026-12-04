import { Format } from '@/components/weekend/format'
import { Hero } from '@/components/weekend/hero'
import { Itinerary } from '@/components/weekend/itinerary'
import { Rosters } from '@/components/weekend/rosters'
import { SiteFooter } from '@/components/weekend/site-footer'
import { Venues } from '@/components/weekend/venues'

export default function Page() {
  return (
    <>
      <Hero />
      <main>
        <Rosters />
        <Format />
        <Itinerary />
        <Venues />
      </main>
      <SiteFooter />
    </>
  )
}
