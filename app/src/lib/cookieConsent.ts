export const COOKIE_CONSENT_KEY = 'bedee-cookie-consent'
export const COOKIE_CONSENT_EVENT = 'bedee-cookie-consent'
export type CookieConsentValue = 'accepted' | 'rejected'

export function dispatchCookieConsent(value: CookieConsentValue) {
  window.dispatchEvent(new CustomEvent(COOKIE_CONSENT_EVENT, { detail: value }))
}