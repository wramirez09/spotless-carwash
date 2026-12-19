import type { SchemaTypeDefinition } from 'sanity'

// Reusable objects
import ctaLink from './objects/ctaLink'
import imageWithAlt from './objects/imageWithAlt'
import reportBlockContent from './objects/reportBlockContent'
import {
  reportCode,
  reportList,
  reportProse,
  reportQuote,
  reportSection,
  reportSubsection,
  reportTable,
  reportTableRow,
} from './objects/reportWidgets'

// Singletons (one document per type)
import siteSettings from './singletons/siteSettings'
import navbar from './singletons/navbar'
import footer from './singletons/footer'
import hero from './singletons/hero'
import heroLights from './singletons/heroLights'
import washesSection from './singletons/washesSection'
import howSection from './singletons/howSection'
import washClubSection from './singletons/washClubSection'
import locationsSection from './singletons/locationsSection'
import bays from './singletons/bays'
import testimonialSection from './singletons/testimonialSection'
import instructions from './singletons/instructions'
import otherServices from './singletons/otherServices'
import tokens from './singletons/tokens'
import email from './singletons/email'
import faqPage from './singletons/faqPage'
import buyTokensPage from './singletons/buyTokensPage'
import buyTokensSuccessPage from './singletons/buyTokensSuccessPage'
import subscriptionPage from './singletons/subscriptionPage'
import subscriptionSection from './singletons/subscriptionSection'
import privacyPage from './singletons/privacyPage'
import termsPage from './singletons/termsPage'
import seoAuditPage from './singletons/seoAuditPage'
import marketingAuditPage from './singletons/marketingAuditPage'
import competitorReportPage from './singletons/competitorReportPage'

// Documents (multiple per type)
import location from './documents/location'
import washPackage from './documents/washPackage'
import dialStep from './documents/dialStep'
import faqEntry from './documents/faqEntry'

export const SINGLETON_TYPES = [
  'siteSettings',
  'navbar',
  'footer',
  'hero',
  'heroLights',
  'washesSection',
  'howSection',
  'washClubSection',
  'locationsSection',
  'bays',
  'testimonialSection',
  'instructions',
  'otherServices',
  'tokens',
  'subscriptionSection',
  'emailSection',
  'faqPage',
  'buyTokensPage',
  'buyTokensSuccessPage',
  'subscriptionPage',
  'privacyPage',
  'termsPage',
  'seoAuditPage',
  'marketingAuditPage',
  'competitorReportPage',
] as const

export const schemaTypes: SchemaTypeDefinition[] = [
  // objects
  ctaLink,
  imageWithAlt,
  reportBlockContent,
  reportTableRow,
  reportTable,
  reportList,
  reportCode,
  reportQuote,
  reportProse,
  reportSubsection,
  reportSection,
  // singletons
  siteSettings,
  navbar,
  footer,
  hero,
  heroLights,
  washesSection,
  howSection,
  washClubSection,
  locationsSection,
  bays,
  testimonialSection,
  instructions,
  otherServices,
  tokens,
  subscriptionSection,
  email,
  faqPage,
  buyTokensPage,
  buyTokensSuccessPage,
  subscriptionPage,
  privacyPage,
  termsPage,
  seoAuditPage,
  marketingAuditPage,
  competitorReportPage,
  // documents
  location,
  washPackage,
  dialStep,
  faqEntry,
]
