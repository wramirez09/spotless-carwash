import type { Pkg } from '@/src/data/washes'
import JsonLd from './JsonLd'

/**
 * OfferCatalog structured data, built from the same live packages the page
 * renders, so search results can never advertise a price the page doesn't.
 * Token packs are not listed: they are no longer sold on the site.
 */
export default function OfferCatalogSchema({ packages }: { packages: readonly Pkg[] }) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'OfferCatalog',
    name: 'Wash packages',
    itemListElement: packages.map((pkg) => ({
      '@type': 'Offer',
      name: pkg.name,
      price: pkg.priceNumber.toFixed(2),
      priceCurrency: 'USD',
      itemOffered: {
        '@type': 'Service',
        name: `${pkg.name} car wash`,
        description: pkg.features
          .filter((f) => f.included)
          .map((f) => f.text)
          .join(', '),
      },
    })),
  }
  return <JsonLd data={data} />
}
