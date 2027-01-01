import { useEffect, useRef, useState } from 'react'
import { trackEvent } from '../analytics'
import { bookingLanguage, bookingUrl, site } from '../data/site'
import { Link } from '../i18n/LocalLink'
import { keepThaiWords } from '../i18n/thaiNoBreak'
import { useT } from '../i18n/useT'
import { SectionHeading } from './SectionHeading'
import { SiteImage } from './SiteImage'

/** Seconds into public/videos/casa-de-lipe-tour.mp4 where the narration of each part starts. */
const chapters = [
  { start: 0, label: 'The resort and private beach' },
  { start: 21.6, label: 'Pool villas and sea views' },
  { start: 47, label: 'Seaside dining and sunset' },
  { start: 64.1, label: 'Snorkelling and clear kayaks' },
]

const tourTitle = 'A Day at Casa De Lipe'
const tourLead =
  'Take a short walk through our resort, from the private beach and pool villas to dinner by the sea as the sun goes down.'

/** GA4's recommended video event names and parameters. */
const trackVideo = (name: 'video_start' | 'video_complete', extra: Record<string, string> = {}) =>
  trackEvent(name, {
    video_title: tourTitle,
    video_url: new URL(site.tourVideo.split('?')[0], window.location.origin).href,
    video_provider: 'self-hosted',
    video_duration: 75,
    ...extra,
  })

const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`

export function ResortTour() {
  const { t, lang } = useT()
  const videoRef = useRef<HTMLVideoElement>(null)
  const [started, setStarted] = useState(false)
  const [failed, setFailed] = useState(false)
  const [chapter, setChapter] = useState(0)
  const pendingSeek = useRef<number | null>(null)
  /** Where this viewing began; cleared once `video_start` has been sent. */
  const startSource = useRef<string | null>(null)
  const subtitles = site.tourSubtitles[lang]

  // The `default` attribute is ignored when a track is swapped in after load.
  useEffect(() => {
    const track = videoRef.current?.textTracks[0]
    if (track) track.mode = 'showing'
  }, [subtitles, started])

  // Stop the sound when the visitor scrolls away from the player.
  useEffect(() => {
    const video = videoRef.current
    if (!video || !started) return
    let seen = false
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) seen = true
      else if (seen && !document.fullscreenElement) video.pause()
    })
    observer.observe(video)
    return () => observer.disconnect()
  }, [started])

  const play = (start?: number) => {
    const video = videoRef.current
    if (!video) return
    if (failed) video.load()
    if (!started) startSource.current = start === undefined ? 'play_button' : chapters.find((c) => c.start === start)!.label
    setFailed(false)
    setStarted(true)
    if (start !== undefined) {
      video.currentTime = start
      // Some browsers drop a seek made before the metadata has loaded.
      pendingSeek.current = video.readyState === 0 ? start : null
      setChapter(chapters.findIndex((c) => c.start === start))
      const box = video.getBoundingClientRect()
      if (box.top < 0 || box.bottom > window.innerHeight) video.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
    // Called inside the click handler so mobile Safari allows playback with sound.
    video.play().catch(() => {})
  }

  const onLoaded = () => {
    const video = videoRef.current
    const start = pendingSeek.current
    pendingSeek.current = null
    if (video && start !== null && Math.abs(video.currentTime - start) > 0.5) video.currentTime = start
  }

  const onTime = () => {
    if (pendingSeek.current !== null) return
    const now = videoRef.current?.currentTime ?? 0
    let current = 0
    chapters.forEach((c, i) => {
      if (now >= c.start - 0.05) current = i
    })
    setChapter(current)
  }

  return (
    <section className="section tour-section">
      <div className="wrap tour-layout">
        <div className="tour-head">
          <p className="eyebrow">{t('Resort Tour')}</p>
          <SectionHeading>{t(tourTitle)}</SectionHeading>
          <p className="lead">{keepThaiWords(t(tourLead))}</p>
        </div>

        <div className="tour-player">
          <video
            ref={videoRef}
            src={site.tourVideo}
            width={720}
            height={1280}
            preload="none"
            playsInline
            controls={started}
            aria-label={t('Casa De Lipe resort tour video')}
            onLoadedMetadata={onLoaded}
            onTimeUpdate={onTime}
            onPlaying={() => {
              if (!startSource.current) return
              trackVideo('video_start', { source: startSource.current })
              startSource.current = null
            }}
            onEnded={() => {
              trackVideo('video_complete')
              if (videoRef.current) videoRef.current.currentTime = 0
              setStarted(false)
              setChapter(0)
            }}
            onError={() => {
              pendingSeek.current = null
              setFailed(true)
              setStarted(false)
            }}
          >
            {started && subtitles ? (
              <track
                key={lang}
                kind="captions"
                src={subtitles}
                srcLang={lang}
                label={lang === 'zh' ? '中文' : 'English'}
                default
              />
            ) : null}
          </video>
          {started ? null : (
            <button
              type="button"
              className="tour-cover"
              onClick={() => play()}
              aria-label={`${t('Play the Casa De Lipe resort tour video')} ${failed ? t('The video could not load. Tap to try again.') : '1:15'}`}
            >
              <SiteImage src={site.tourPoster} width={720} height={1280} sizes="360px" />
              <span className="tour-play" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5.5v13a.8.8 0 0 0 1.2.7l10.4-6.5a.8.8 0 0 0 0-1.4L9.2 4.8A.8.8 0 0 0 8 5.5z" />
                </svg>
              </span>
              <span className="tour-duration" aria-hidden="true">
                {failed ? t('The video could not load. Tap to try again.') : '1:15'}
              </span>
            </button>
          )}
        </div>

        <div className="tour-body">
          <ol className="tour-chapters" aria-label={t('Video chapters')}>
            {chapters.map((c, i) => (
              <li key={c.start}>
                <button
                  type="button"
                  className={started && chapter === i ? 'is-active' : undefined}
                  aria-current={started && chapter === i ? 'true' : undefined}
                  onClick={() => play(c.start)}
                >
                  <span className="tour-time">{clock(c.start)}</span>
                  <span>{keepThaiWords(t(c.label))}</span>
                </button>
              </li>
            ))}
          </ol>
          <div className="tour-actions">
            <a className="book-now" href={bookingUrl({ language: bookingLanguage[lang] })} target="_blank" rel="noreferrer">
              {t('Book Now')}
            </a>
            <Link className="text-link" to="/villas">
              {t('View all villas')}
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
