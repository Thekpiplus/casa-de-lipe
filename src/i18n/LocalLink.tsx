import { forwardRef, useCallback, type ReactNode } from 'react'
import {
  Link as RouterLink,
  Navigate as RouterNavigate,
  NavLink as RouterNavLink,
  useNavigate,
  type LinkProps,
  type NavigateOptions,
  type NavigateProps,
  type NavLinkProps,
} from 'react-router-dom'
import { useLanguage } from './LanguageContext'
import { localizePath } from './paths'

/** Router links that keep the visitor in the current language (/th/..., /zh/...). */
export const Link = forwardRef<HTMLAnchorElement, LinkProps>(function Link({ to, ...rest }, ref) {
  const { lang } = useLanguage()
  return <RouterLink ref={ref} to={typeof to === 'string' ? localizePath(to, lang) : to} {...rest} />
})

export const NavLink = forwardRef<HTMLAnchorElement, NavLinkProps>(function NavLink({ to, ...rest }, ref) {
  const { lang } = useLanguage()
  return <RouterNavLink ref={ref} to={typeof to === 'string' ? localizePath(to, lang) : to} {...rest} />
})

export function Navigate({ to, ...rest }: NavigateProps) {
  const { lang } = useLanguage()
  return <RouterNavigate to={typeof to === 'string' ? localizePath(to, lang) : to} {...rest} />
}

/**
 * A real href inside a clickable card, so crawlers and no-JS visitors can follow it.
 * Once the app runs, the card's own click handler navigates and respects drag gestures.
 */
export function CardLink({ to, children }: { to: string; children: ReactNode }) {
  const { lang } = useLanguage()
  return (
    <a href={localizePath(to, lang)} tabIndex={-1} draggable={false} onClick={(e) => e.preventDefault()}>
      {children}
    </a>
  )
}

export function useLocalizedNavigate() {
  const navigate = useNavigate()
  const { lang } = useLanguage()
  return useCallback((to: string, opts?: NavigateOptions) => navigate(localizePath(to, lang), opts), [navigate, lang])
}
