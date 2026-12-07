// Token purchasing was removed from the site in December 2026: the /buy-tokens
// pages and the "#tokens" sections are gone, and the old URLs redirect home
// (next.config.mjs).
//
// The nav and footer links come from Sanity, and the live documents still hold
// entries for those pages and anchors. Filtering them here keeps the site free
// of links to things that no longer exist, whatever the Studio holds.

const SITE_ORIGIN = 'https://spotlessautowash.com'

/**
 * True for a link on this site to the removed token checkout (/buy-tokens and
 * anything under it) or to a removed token section (`#tokens`,
 * `#subscription`).
 */
export function isTokenPurchaseHref(href: string | undefined | null): boolean {
  const raw = (href ?? '').trim()
  if (!raw) return false

  let url: URL
  try {
    url = new URL(raw, SITE_ORIGIN)
  } catch {
    return false
  }

  // Relative links resolve onto SITE_ORIGIN; absolute ones count only when
  // they point back at this site (www. included). tel:/mailto: have no host.
  if (!/(^|\.)spotlessautowash\.com$/.test(url.hostname)) return false

  const path = url.pathname.toLowerCase().replace(/\/+$/, '')
  return (
    path === '/buy-tokens' ||
    path.startsWith('/buy-tokens/') ||
    url.hash === '#tokens' ||
    url.hash === '#subscription'
  )
}

/** The same list without links to the removed token pages and sections. */
export function withoutTokenPurchaseLinks<T extends { href?: string | null }>(
  links: readonly T[],
): T[] {
  return links.filter((l) => !isTokenPurchaseHref(l.href))
}
