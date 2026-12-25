/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** GA4 measurement ID, e.g. G-XXXXXXX. Analytics stays off when empty. */
  readonly VITE_GA_MEASUREMENT_ID?: string
  /** Google Search Console HTML-tag verification token. */
  readonly VITE_GSC_VERIFICATION?: string
}
