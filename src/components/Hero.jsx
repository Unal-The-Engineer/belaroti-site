import { useEffect, useRef } from 'react'
import logo from '../assets/logo.png'
import { useLang } from '../LanguageContext'

export default function Hero() {
  const { t } = useLang()
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    requestAnimationFrame(() => el.classList.add('visible'))
  }, [])

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-white hero-dot-grid px-5 sm:px-6 pt-28 pb-20"
    >
      {/* Animated background orbs */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="animate-floatA absolute top-1/4 left-1/4 w-[520px] h-[520px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(201,168,76,0.18) 0%, transparent 70%)' }} />
        <div className="animate-floatB absolute top-0 right-1/4 w-[600px] h-[600px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(27,43,94,0.12) 0%, transparent 65%)' }} />
        <div className="animate-floatC absolute bottom-0 left-1/2 -translate-x-1/2 w-[400px] h-[400px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(201,168,76,0.10) 0%, transparent 70%)' }} />
      </div>

      <div ref={ref} className="fade-up relative z-10 text-center max-w-4xl mx-auto">

        {/* Hero logo */}
        <div className="flex justify-center mb-8">
          <img src={logo} alt="BELORATI" className="h-36 w-auto drop-shadow-sm" />
        </div>

        {/* Editorial tagline */}
        <div className="flex items-center justify-center gap-3 sm:gap-5 mb-10">
          <div className="h-px w-6 sm:w-10 bg-gold-500/50 shrink-0" />
          <div className="flex items-center gap-2 sm:gap-3.5 flex-wrap justify-center">
            {t.hero.words.map((word, i) => (
              <span key={word} className="flex items-center gap-2 sm:gap-3.5">
                <span className="text-[9px] sm:text-[11px] font-semibold tracking-[0.18em] sm:tracking-[0.28em] text-navy-400 uppercase whitespace-nowrap">
                  {word}
                </span>
                {i < 2 && <span className="w-0.5 h-3 bg-gold-400/60 rounded-full" />}
              </span>
            ))}
          </div>
          <div className="h-px w-6 sm:w-10 bg-gold-500/50 shrink-0" />
        </div>

        {/* Main heading */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.1] mb-8 text-navy-800">
          {t.hero.h1a}
          <br />
          <span className="gradient-text">{t.hero.h1b}</span>
        </h1>

        {/* Sub-tagline */}
        <p className="text-lg md:text-xl text-navy-500 max-w-2xl mx-auto mb-12 leading-relaxed">
          {t.hero.sub}
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#iletisim"
            className="group relative px-9 py-4 rounded-full bg-navy-800 text-white font-semibold text-base shadow-lg shadow-navy-800/20 hover:shadow-xl hover:shadow-navy-800/30 hover:bg-navy-700 transition-all overflow-hidden"
          >
            {t.hero.cta1}
          </a>
          <a
            href="#hizmetler"
            className="px-9 py-4 rounded-full border-2 border-navy-200 text-navy-700 font-semibold text-base hover:border-gold-500 hover:text-gold-600 hover:bg-gold-500/5 transition-all"
          >
            {t.hero.cta2}
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <div className="w-6 h-9 rounded-full border-2 border-navy-200 flex items-start justify-center pt-1.5">
          <div className="w-1 h-2 rounded-full bg-gold-400 animate-bounce" />
        </div>
      </div>
    </section>
  )
}
