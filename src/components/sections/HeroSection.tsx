import { getTranslations } from 'next-intl/server'
import { HeroContent } from './HeroContent'
import { HeroPrecisionOverlay } from './HeroPrecisionOverlay'
import { HeroSceneWrapper } from './HeroSceneWrapper'

export const HeroSection = async () => {
  const t = await getTranslations('hero')

  return (
    <section className="relative min-h-screen overflow-hidden bg-deep">
      <div className="absolute inset-0 z-0">
        <div
          className="absolute left-1/2 top-1/4 h-[500px] w-[700px] -translate-x-1/2 rounded-full opacity-10"
          style={{ background: 'radial-gradient(ellipse 50% 50% at 50% 50%, #AB19F5 0%, transparent 100%)' }}
        />
        <div className="hero-grain absolute inset-0" aria-hidden="true" />
        <span className="pointer-events-none absolute left-[10%] top-[20%] select-none font-heading text-[clamp(8rem,25vw,25rem)] font-extrabold text-raised">
          01
        </span>
      </div>

      <HeroSceneWrapper />
      <HeroPrecisionOverlay />

      <div className="relative z-[2] mx-auto flex min-h-screen max-w-[1440px] flex-col justify-center px-6 pb-20 pt-32 md:px-20">
        <HeroContent>
          <p data-hero-reveal className="font-body text-[13px] font-medium uppercase tracking-kicker text-violet">
            {t('kicker')}
          </p>
          <div data-hero-reveal className="mt-6">
            <p className="font-heading text-[clamp(1.5rem,4vw,2rem)] font-extrabold tracking-tight text-muted">
              {t('overline')}
            </p>
            <h1 className="font-heading text-[clamp(3rem,12vw,8rem)] font-extrabold leading-none tracking-[-0.04em] text-primary">
              {t('name')}
            </h1>
          </div>
          <div data-hero-reveal className="mt-6 h-[5px] w-[120px] bg-violet" />
          <p data-hero-reveal className="mt-6 max-w-xl font-body text-lg leading-relaxed text-muted md:text-xl">
            {t('subtitle')}
          </p>
          <div data-hero-reveal className="mt-8 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="inline-flex items-center justify-center rounded-sharp bg-violet px-7 py-4 font-body text-[15px] font-semibold tracking-wide text-deep transition-opacity hover:opacity-90"
            >
              {t('ctaProjects')}
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-sharp border border-hairline px-7 py-4 font-body text-[15px] font-semibold tracking-wide text-primary transition-colors hover:border-muted"
            >
              {t('ctaContact')}
            </a>
          </div>
        </HeroContent>
      </div>

      <span className="absolute bottom-10 left-6 z-[3] font-body text-[11px] font-medium uppercase tracking-label text-faint md:left-10">
        {t('labelLocation')}
      </span>
      <span className="absolute bottom-10 right-6 z-[3] font-body text-[11px] font-medium uppercase tracking-label text-faint md:right-10">
        {t('labelCoords')}
      </span>
      <span className="absolute left-6 top-1/2 z-[3] hidden -translate-y-1/2 font-body text-[11px] font-medium uppercase tracking-label text-faint [writing-mode:vertical-rl] md:block">
        {t('labelBuild')}
      </span>
      <span className="absolute right-6 top-1/2 z-[3] hidden -translate-y-1/2 font-body text-[11px] font-medium uppercase tracking-label text-faint [writing-mode:vertical-rl] md:block">
        {t('labelScroll')}
      </span>
    </section>
  )
}
