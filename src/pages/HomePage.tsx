import { Hero } from '@/components/sections/Hero'
import { Stats } from '@/components/sections/Stats'
import { HowItWorks } from '@/components/sections/HowItWorks'
import { RecentResults } from '@/components/sections/RecentResults'
import { CategoryQuickLinks } from '@/components/sections/CategoryQuickLinks'
import { WhatWeTestFor } from '@/components/sections/WhatWeTestFor'
import { WhyItMatters } from '@/components/sections/WhyItMatters'
import { TrustBand } from '@/components/sections/TrustBand'
import { B2BTeaser } from '@/components/sections/B2BTeaser'
import { AppCTA } from '@/components/sections/AppCTA'

export function HomePage() {
  return (
    <main>
      <Hero />
      <Stats />
      <HowItWorks />
      <RecentResults />
      <CategoryQuickLinks />
      <WhatWeTestFor />
      <WhyItMatters />
      <TrustBand />
      <B2BTeaser />
      <AppCTA />
    </main>
  )
}
