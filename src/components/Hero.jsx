import { useEffect, useRef } from 'react'

export default function Hero() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    requestAnimationFrame(() => el.classList.add('visible'))
  }, [])

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-white px-6 pt-24 pb-16"
    >
      {/* Soft glow background */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <div className="w-[700px] h-[700px] rounded-full bg-gradient-radial from-gold-300/20 via-navy-100/10 to-transparent blur-3xl" />
      </div>

      <div ref={ref} className="fade-up relative z-10 text-center max-w-4xl mx-auto">
        {/* Tagline badge */}
        <span className="inline-block mb-6 px-4 py-1.5 rounded-full border border-gold-400/40 bg-gold-400/10 text-gold-600 text-xs font-semibold tracking-widest uppercase">
          Danışmanlık • Teknoloji • Performans
        </span>

        {/* Main heading */}
        <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold leading-tight mb-6">
          <span className="gradient-text">Operasyonel</span>{' '}
          <span className="text-navy-800">Mükemmelliği</span>
          <br />
          <span className="text-navy-800">Birlikte İnşa Edelim</span>
        </h1>

        {/* Sub-tagline */}
        <p className="text-lg md:text-xl text-navy-500 max-w-2xl mx-auto mb-10 leading-relaxed">
          Üretim ve operasyon süreçlerinizde sürdürülebilir performans için mühendislik
          uzmanlığı ve veri odaklı çözümler sunuyoruz.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#iletisim"
            className="px-8 py-3.5 rounded-full bg-navy-800 text-white font-semibold text-base shadow-lg hover:bg-navy-700 hover:shadow-navy-800/20 hover:shadow-xl transition-all"
          >
            İletişime Geç
          </a>
          <a
            href="#hizmetler"
            className="px-8 py-3.5 rounded-full border-2 border-navy-200 text-navy-700 font-semibold text-base hover:border-gold-500 hover:text-gold-600 transition-all"
          >
            Hizmetlerimiz
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-navy-300">
        <span className="text-xs tracking-widest uppercase">Keşfet</span>
        <div className="w-px h-8 bg-gradient-to-b from-navy-300 to-transparent animate-pulse" />
      </div>
    </section>
  )
}
