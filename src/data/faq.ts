
export type FAQ = { q: string; a: string }

// Fallback for the faqEntry documents in Sanity, which win whenever they
// exist. Stripe-managed token prices use placeholders in lib/pricingCopy.ts.
// Wash Club membership pricing follows the supplied Touch4Wash plan details.
// Token purchase questions were removed with online token sales.

export const faqs: FAQ[] = [
  {
    q: 'How does a touchless car wash work?',
    a: 'A touchless automatic wash uses high-pressure water and chemical pre-soaks to lift dirt off your car — no brushes, cloth strips, or rotating tracts ever touch the paint. You drive in, line up on the green light, put it in park, and the system pre-soaks, soaps, rinses, and air-dries your car in about 4 minutes 30 seconds.',
  },
  {
    q: 'How do I use a self-serve car wash bay?',
    a: 'Pull in and pay at the meter ($4.00 for 5 minutes — cash, card, tap, or Apple Pay), then dial through the nine settings: tire & wheel cleaner, low-pressure presoak, high-pressure detergent, foaming brush, high-pressure rinse, clear coat sealant, Durashield, and spot-free rinse. Always work top-down, let the presoak dwell 10–20 seconds, and finish on spot-free rinse — never Durashield as the last step.',
  },
  {
    q: 'What are your hours?',
    a: 'Both Spotless Carwash locations in Forest Park are open 7am–10pm, every day. The automatic and self-serve bays are card-and-cash operated at the bay — Visa, Mastercard, Amex, tap, Apple Pay, cash, and wash tokens accepted.',
  },
  {
    q: 'Are your bays heated in winter?',
    a: 'The Roosevelt Road location has heated, enclosed automatic bays for winter washing — your car is washed and air-dried inside the bay so doors and locks don\'t freeze on the way out. The Madison Street location has open-fronted bays.',
  },
  {
    q: 'Where are you located in Forest Park?',
    a: 'Spotless Carwash has two locations in Forest Park, IL: 7343 Roosevelt Road and 7802 Madison Street. Both sites have automatic touchless bays and self-serve wand bays, and both are open 7am–10pm daily.',
  },
  {
    q: 'Do tokens expire?',
    a: 'No. Spotless wash tokens never expire and can be used at either Forest Park location with no restrictions.',
  },

  // Spotless Wash Club membership FAQs
  {
    q: 'What is the Spotless Wash Club?',
    a: 'A monthly membership with one automatic wash per day at your selected wash level. Plans start at $32.99 per month.',
  },
  {
    q: 'What is the difference between the memberships?',
    a: 'Ultimate includes the Ultimate automatic wash; Supreme includes the Supreme automatic wash with DuraShield wax. VIP includes any automatic wash level plus up to four self-serve washes per month.',
  },
  {
    q: 'Can I use my membership at other Spotless locations?',
    a: 'Yes, one membership works at all Spotless locations.',
  },
  {
    q: 'How do I use the Touch4Wash app at the car wash?',
    a: 'Download Touch4Wash, select your location and wash bay, then follow the prompts to activate your wash.',
  },
  {
    q: 'Can I earn rewards without a membership?',
    a: 'Yes. Pay for eligible individual washes through Touch4Wash and earn loyalty rewards. No Wash Club membership is required.',
  },
  {
    q: 'Can I cancel my membership?',
    a: 'Yes. Plans are billed monthly and can be canceled anytime. Each plan is limited to one registered vehicle.',
  },
]
