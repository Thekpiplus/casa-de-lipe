/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Google Tag Manager container ID, e.g. GTM-XXXXXXX. */
  readonly VITE_GTM_ID?: string
  /** GA4 measurement ID, e.g. G-XXXXXXX. Analytics stays off when empty. */
  readonly VITE_GA_MEASUREMENT_ID?: string
  /** Google Search Console HTML-tag verification token. */
  readonly VITE_GSC_VERIFICATION?: string
}
