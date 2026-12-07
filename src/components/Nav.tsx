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

const RIBBON_FALLBACK = "Since 1995 · Forest Park's car wash for 30 years"

const NAV_FALLBACK: NavData = {
  sectionLinks: [
    { label: 'Washes', href: '/#washes' },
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
  const data = await sanityFetch<Partial<NavData> & { ribbonText?: string }>(NAV_QUERY)
  const nav: NavData = {
    ...NAV_FALLBACK,
    ...(data ?? {}),
    // The live navbar document still links to the removed token section, so
    // token links are dropped here whatever the Studio holds.
    sectionLinks: withoutTokenPurchaseLinks(data?.sectionLinks ?? NAV_FALLBACK.sectionLinks),
    pageLinks: withoutTokenPurchaseLinks(data?.pageLinks ?? NAV_FALLBACK.pageLinks),
  }
  return <NavClient data={nav} ribbonText={data?.ribbonText || RIBBON_FALLBACK} />
}
