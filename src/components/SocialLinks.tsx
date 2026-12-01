import { site } from '../data/site'

export function SocialLinks() {
  return (
    <div className="socials">
      <a href={site.social.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      </a>
      <a href={site.social.facebook} target="_blank" rel="noreferrer" aria-label="Facebook">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M14 9h3V6h-3c-1.7 0-3 1.3-3 3v2H9v3h2v7h3v-7h3l1-3h-4V9c0-.6.4-1 1-1z" />
        </svg>
      </a>
      <a href={site.social.line} target="_blank" rel="noreferrer" aria-label="Line">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M19.5 4.2C17.7 2.8 15.1 2 12 2 6.5 2 2 5.6 2 10c0 4 3.6 7.4 8.4 8 .3.1.7.2.8.5.1.2.1.6 0 .9l-.3 1.7c-.1.4.3.8.7.6C16.8 19.6 22 15.3 22 10c0-2.3-1-4.4-2.5-5.8zM8.3 12.7H6.7c-.3 0-.5-.2-.5-.5V8.3c0-.3.2-.5.5-.5s.5.2.5.5v3.4h1.1c.3 0 .5.2.5.5s-.2.5-.5.5zm2.4.5c-.3 0-.5-.2-.5-.5V8.3c0-.3.2-.5.5-.5s.5.2.5.5v4.4c0 .3-.2.5-.5.5zm4.5 0h-2.4c-.3 0-.5-.2-.5-.5V8.3c0-.3.2-.5.5-.5s.5.2.5.5v3.4h1.9c.3 0 .5.2.5.5s-.2.5-.5.5zm3.1-.5c0 .3-.2.5-.5.5s-.5-.2-.5-.5v-1.5l-1.7 2.2c-.1.1-.2.2-.4.2s-.3-.1-.4-.2l-1.7-2.2v1.5c0 .3-.2.5-.5.5s-.5-.2-.5-.5V8.3c0-.2.1-.4.3-.5.2-.1.4-.1.5 0l2.3 2.9 2.3-2.9c.1-.1.3-.1.5 0 .2.1.3.3.3.5v4.4z" />
        </svg>
      </a>
    </div>
  )
}
