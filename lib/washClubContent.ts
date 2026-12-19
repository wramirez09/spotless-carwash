import { sanityFetch } from './sanityFetch'

export type WashClubBenefit = {
  title: string
  description: string
}

export type WashClubPlan = {
  name: string
  category: string
  price: string
  theme: string
  featured: boolean
  features: string[]
  button: string
  href: string
}

export type WashClubCallout = {
  eyebrow: string
  title: string
  description: string
  cta: {
    label: string
    href: string
    external?: boolean
  }
}

export type WashClubContent = {
  eyebrow: string
  headline: string
  accent: string
  description: string
  valueLine: string

  benefits: WashClubBenefit[]

  locations: {
    title: string
    description: string
  }

  plans: WashClubPlan[]

  loyalty: {
    eyebrow: string
    title: string
    description: string
    note: string
  }

  app: {
    title: string
    accent: string
    description: string
    apple: string
    google: string
  }

  callout: WashClubCallout
}

const WASH_CLUB_QUERY = `
  *[_type == "washClubSection" && _id == "washClubSection"][0] {
    eyebrow,
    headline,
    accent,
    description,
    valueLine,

    benefits[] {
      title,
      description
    },

    locations {
      title,
      description
    },

    plans[] {
      name,
      category,
      price,
      theme,
      featured,
      features,
      button,
      href
    },

    loyalty {
      eyebrow,
      title,
      description,
      note
    },

    app {
      title,
      accent,
      description,
      apple,
      google
    },

    callout {
      eyebrow,
      title,
      description,
      cta {
        label,
        href,
        external
      }
    }
  }
`

export async function getWashClubContent() {
  return sanityFetch<Partial<WashClubContent>>(
    WASH_CLUB_QUERY,
    {
      tags: ['washClubSection'],
    },
  )
}