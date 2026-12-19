
import NavClient, { type NavData } from './NavClient'
import { sanityFetch } from '@/lib/sanityFetch'
import { withoutTokenPurchaseLinks } from '@/lib/tokenLinks'

const NAV_QUERY = `*[_type == "navbar"][0]{
  logo,
  sectionLinks[]{ label, href, external },
  pageLinks[]{ label, href, external },
  phone,
  phoneHref,
  email,
  hoursLine,
  ribbonText
}`

const RIBBON_FALLBACK =
  'New! Join the Spotless Wash Club starting at $32.99 per month.'

const NAV_FALLBACK: NavData = {
  sectionLinks: [
    { label: 'Washes', href: '/#washes' },
    { label: 'Wash Club', href: '/#wash-club' },
    { label: 'How it works', href: '/#how' },
    { label: 'Bays', href: '/#bays' },
    { label: 'Services', href: '/#services' },
  ],
  pageLinks: [
    { label: 'Roosevelt Rd', href: '/locations/roosevelt-rd' },
    { label: 'Madison St', href: '/locations/madison-st' },
    { label: 'FAQ', href: '/faq' },
  ],
  phone: '(708) 771-2945',
  phoneHref: 'tel:7087712945',
  email: 'info@spotlessautowash.com',
  hoursLine: 'Open 7am–10pm, every day',
}

export default async function Nav() {
  const data = await sanityFetch<
    Partial<NavData> & { ribbonText?: string }
  >(NAV_QUERY)

  const nav: NavData = {
    ...NAV_FALLBACK,
    ...(data ?? {}),
    sectionLinks: withoutTokenPurchaseLinks(
      data?.sectionLinks ?? NAV_FALLBACK.sectionLinks
    ),
    pageLinks: withoutTokenPurchaseLinks(
      data?.pageLinks ?? NAV_FALLBACK.pageLinks
    ),
  }

  return (
    <NavClient
      data={nav}
      ribbonText={data?.ribbonText ?? RIBBON_FALLBACK}
    />
  )
}
