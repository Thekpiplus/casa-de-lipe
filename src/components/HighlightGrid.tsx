import { SiteImage } from './SiteImage'
import { homeHighlights } from '../data/catalog'
import { Link } from '../i18n/LocalLink'
import { keepThaiWords } from '../i18n/thaiNoBreak'
import { useT } from '../i18n/useT'

export function HighlightGrid() {
  const { t } = useT()
  return (
    <div className="highlight-grid">
      {homeHighlights.map((item) => (
        <Link className="highlight-card" to={item.to} key={item.title}>
          <div className="highlight-card-media">
            <SiteImage src={item.image} altHint={t(item.title)} className={item.focus} sizes="(max-width: 900px) 50vw, 25vw" />
          </div>
          <h3>{keepThaiWords(t(item.title))}</h3>
          <p>{t(item.text)}</p>
        </Link>
      ))}
    </div>
  )
}
