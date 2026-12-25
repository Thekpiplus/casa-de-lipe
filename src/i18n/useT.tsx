import { Fragment, useMemo, type ReactNode } from 'react'
import { useLanguage } from './LanguageContext'
import { localizePath } from './paths'
import { translate } from './translate'

export function useT() {
  const { lang } = useLanguage()
  return useMemo(() => {
    const t = (text: string, vars?: Record<string, string | number>) => translate(text, lang, vars)
    /** Like t, but `{name}` placeholders are replaced with React nodes (links, bold text). */
    const tn = (text: string, nodes: Record<string, ReactNode>) =>
      translate(text, lang)
        .split(/(\{\w+\})/)
        .map((part, i) => {
          const key = part.match(/^\{(\w+)\}$/)?.[1]
          return <Fragment key={i}>{key && key in nodes ? nodes[key] : part}</Fragment>
        })
    const lp = (to: string) => localizePath(to, lang)
    return { t, tn, lp, lang }
  }, [lang])
}
