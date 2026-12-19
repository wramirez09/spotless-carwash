// @vitest-environment node
import { beforeEach, describe, expect, it, vi } from 'vitest'

const { sanityFetch } = vi.hoisted(() => ({
  sanityFetch: vi.fn(),
}))

vi.mock('./sanityFetch', () => ({ sanityFetch }))

import { getWashClubContent } from './washClubContent'

beforeEach(() => {
  vi.resetAllMocks()
})

describe('getWashClubContent', () => {
  it('returns membership content authored in Sanity', async () => {
    const content = {
      headline: 'The weather is unpredictable.',
      accent: "Your wash costs shouldn't be.",
      valueLine: 'Starting at $32.99/month.',
      plans: [
        {
          name: 'Ultimate',
          category: 'Monthly / Automatic',
          price: '32.99',
          theme: 'purple',
          featured: false,
          features: ['Ultimate automatic wash'],
          button: 'Join Ultimate',
          href: 'https://touch4wash.com/',
        },
      ],
    }

    sanityFetch.mockResolvedValue(content)

    await expect(getWashClubContent()).resolves.toEqual(content)
  })

  it('returns null when no Wash Club document is available', async () => {
    sanityFetch.mockResolvedValue(null)

    await expect(getWashClubContent()).resolves.toBeNull()
  })

  it('preserves partial CMS content for component fallbacks', async () => {
    const content = {
      headline: 'Welcome to the Wash Club',
    }

    sanityFetch.mockResolvedValue(content)

    await expect(getWashClubContent()).resolves.toEqual(content)
  })

  it('queries the correct singleton with its cache tag', async () => {
    sanityFetch.mockResolvedValue(null)

    await getWashClubContent()

    expect(sanityFetch).toHaveBeenCalledTimes(1)

    expect(sanityFetch).toHaveBeenCalledWith(
      expect.stringContaining(
        '*[_type == "washClubSection" && _id == "washClubSection"][0]'
      ),
      {
        tags: ['washClubSection'],
      }
    )
  })

  it('requests all membership content sections', async () => {
    sanityFetch.mockResolvedValue(null)

    await getWashClubContent()

    const query = sanityFetch.mock.calls[0][0]

    for (const field of [
      'eyebrow',
      'headline',
      'accent',
      'description',
      'valueLine',
      'benefits[]',
      'locations',
      'plans[]',
      'loyalty',
      'app',
      'callout',
      'cta',
      'href',
      'external',
    ]) {
      expect(query).toContain(field)
    }
  })

  it('preserves the shared location callout content', async () => {
    const content = {
      callout: {
        eyebrow: 'Spotless Wash Club',
        title: 'Keep it clean. Now for less.',
        description:
          'Wash every day starting at $32.99 per month.',
        cta: {
          label: 'Explore Wash Club',
          href: '/#wash-club',
          external: false,
        },
      },
    }

    sanityFetch.mockResolvedValue(content)

    await expect(getWashClubContent()).resolves.toEqual(content)
  })
})