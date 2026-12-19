
'use client'

import { useEffect } from 'react'

type AnalyticsWindow = Window & {
  gtag?: (
    command: 'event',
    eventName: string,
    parameters: Record<string, string>
  ) => void
}

export default function WashClubAnalytics() {
  useEffect(() => {
    function handleClick(event: MouseEvent) {
      const target = event.target

      if (!(target instanceof Element)) return

      const link = target.closest<HTMLAnchorElement>(
        'a[data-wash-club-event]'
      )

      if (!link) return

      const eventName = link.dataset.washClubEvent

      if (!eventName) return

      const analyticsWindow = window as AnalyticsWindow

      if (typeof analyticsWindow.gtag !== 'function') return

      const parameters: Record<string, string> = {
        cta_source:
          link.dataset.washClubSource || 'unknown',
        page_path: window.location.pathname,
      }

      if (link.dataset.washClubPlan) {
        parameters.membership_plan =
          link.dataset.washClubPlan
      }

      analyticsWindow.gtag(
        'event',
        eventName,
        parameters
      )
    }

    document.addEventListener('click', handleClick, true)

    return () => {
      document.removeEventListener('click', handleClick, true)
    }
  }, [])

  return null
}
