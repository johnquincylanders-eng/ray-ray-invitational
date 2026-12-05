import { Format } from '@/components/weekend/format'
import { Hero } from '@/components/weekend/hero'
import { Itinerary } from '@/components/weekend/itinerary'
import { Rosters } from '@/components/weekend/rosters'
import { SiteFooter } from '@/components/weekend/site-footer'
import { Venues } from '@/components/weekend/venues'
import { Villas } from '@/components/weekend/villas'
import { getResults } from '@/lib/results'

// Read live results on every visit so posted scores show up right away.
export const dynamic = 'force-dynamic'

export default async function Page() {
  const results = await getResults()
  return (
    <>
      <Hero results={results} />
      <main>
        <Rosters />
        <Venues />
        <Format />
        <Itinerary results={results} />
        <Villas />
      </main>
      <SiteFooter />
    </>
  )
}
