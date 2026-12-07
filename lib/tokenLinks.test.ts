import { describe, expect, it } from 'vitest'
import { isTokenPurchaseHref, withoutTokenPurchaseLinks } from './tokenLinks'

describe('isTokenPurchaseHref', () => {
  it('matches the removed checkout pages, however they are written', () => {
    for (const href of [
      '/buy-tokens',
      '/buy-tokens/',
      '/buy-tokens?wash=12',
      '/buy-tokens/success?session_id=cs_test_123',
      '/buy-tokens/subscribe',
      '/buy-tokens/subscribe/success',
      'https://spotlessautowash.com/buy-tokens',
      'https://www.spotlessautowash.com/buy-tokens/subscribe',
      '  /buy-tokens  ',
    ]) {
      expect(isTokenPurchaseHref(href), href).toBe(true)
    }
  })

  it('matches anchors to the removed token sections', () => {
    // The live navbar has "Tokens" → /#tokens and the footer "Wash tokens" →
    // /#tokens; the location pages carried the same section.
    for (const href of [
      '/#tokens',
      '#tokens',
      '/locations/madison-st#tokens',
      'https://spotlessautowash.com/#tokens',
      '/#subscription',
    ]) {
      expect(isTokenPurchaseHref(href), href).toBe(true)
    }
  })

  it('leaves every other link alone', () => {
    for (const href of [
      '/',
      '/#washes',
      '/#how',
      '/faq',
      '/locations/roosevelt-rd',
      '/buy-tokens-guide',
      'tel:7087712945',
      'mailto:info@spotlessautowash.com',
      'https://maps.app.goo.gl/5rxFBsNih7m5nzDRA',
      'https://example.com/buy-tokens',
      'https://example.com/#tokens',
    ]) {
      expect(isTokenPurchaseHref(href), href).toBe(false)
    }
  })

  it('treats a missing or unparseable href as not a token link', () => {
    expect(isTokenPurchaseHref(undefined)).toBe(false)
    expect(isTokenPurchaseHref(null)).toBe(false)
    expect(isTokenPurchaseHref('')).toBe(false)
    expect(isTokenPurchaseHref('http://')).toBe(false)
  })
})

describe('withoutTokenPurchaseLinks', () => {
  it('drops token links and keeps the rest in order', () => {
    const links = [
      { label: 'Washes', href: '/#washes' },
      { label: 'Tokens', href: '/#tokens' },
      { label: 'FAQ', href: '/faq' },
      { label: 'Subscribe', href: '/buy-tokens/subscribe' },
      { label: 'No link', href: null },
    ]
    expect(withoutTokenPurchaseLinks(links).map((l) => l.label)).toEqual([
      'Washes',
      'FAQ',
      'No link',
    ])
  })
})
