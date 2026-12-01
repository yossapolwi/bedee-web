'use client'

import { useEffect } from 'react'
import { COOKIE_CONSENT_EVENT, COOKIE_CONSENT_KEY } from '@/lib/cookieConsent'

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID ?? 'GTM-TQ7MRNKH'

declare global {
  interface Window {
    dataLayer?: unknown[]
    __bedeeGtmLoaded?: boolean
  }
}

function loadGoogleTagManager() {
  if (typeof window === 'undefined' || window.__bedeeGtmLoaded) return

  window.dataLayer = window.dataLayer || []
  window.__bedeeGtmLoaded = true

  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`
  document.head.appendChild(script)

  window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' })
}

function shouldLoadFromConsent(): boolean {
  return localStorage.getItem(COOKIE_CONSENT_KEY) === 'accepted'
}

export function GoogleTagManager() {
  useEffect(() => {
    const tryLoad = () => {
      if (shouldLoadFromConsent()) loadGoogleTagManager()
    }

    tryLoad()

    const onConsent = (event: Event) => {
      const detail = (event as CustomEvent<string>).detail
      if (detail === 'accepted') loadGoogleTagManager()
    }

    window.addEventListener(COOKIE_CONSENT_EVENT, onConsent)
    return () => window.removeEventListener(COOKIE_CONSENT_EVENT, onConsent)
  }, [])

  return null
}