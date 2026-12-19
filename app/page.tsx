
import Hero from '@/src/components/Hero'
import Washes from '@/src/components/Washes'
import How from '@/src/components/How'
import Membership from '@/src/components/Membership'
import Locations from '@/src/components/Locations'
import Bays from '@/src/components/Bays'
import Testimonial from '@/src/components/Testimonial'
import Instructions from '@/src/components/Instructions'
import OtherServices from '@/src/components/OtherServices'
import Email from '@/src/components/Email'
import OrganizationSchema from '@/src/components/seo/OrganizationSchema'
import LocalBusinessSchema from '@/src/components/seo/LocalBusinessSchema'
import HowToSchema from '@/src/components/seo/HowToSchema'
import { locations } from '@/src/data/locations'

export const dynamic = 'force-dynamic'

export default function HomePage() {
  return (
    <>
      <OrganizationSchema />
      {locations.map((loc) => (
        <LocalBusinessSchema key={loc.slug} location={loc} />
      ))}
      <HowToSchema />

      <Hero />
      <Washes />
      <How />
      <Membership />
      <Locations />
      <Bays />
      <Testimonial />
      <Email />
      <Instructions />
      <OtherServices />
    </>
  )
}
