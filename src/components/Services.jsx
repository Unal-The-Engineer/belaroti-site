import { useEffect, useRef } from 'react'
import { useLang } from '../LanguageContext'

export default function Services() {
  const { t } = useLang()
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.08 }
    )
    ref.current?.querySelectorAll('.fade-up').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="hizmetler" className="bg-navy-900 py-24 px-6" ref={ref}>
      <div className="max-w-7xl mx-auto">

        <div className="mb-16">
          <div className="fade-up flex items-center gap-4 mb-4">
            <div className="h-px w-8 bg-gold-500" />
            <p className="text-xs font-semibold tracking-widest uppercase text-gold-400">{t.services.label}</p>
          </div>
          <h2 className="fade-up text-4xl md:text-5xl font-bold text-white leading-tight">
            {t.services.h2}
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 gap-px bg-white/10 rounded-2xl overflow-hidden">
          {t.services.items.map((s, i) => (
            <div
              key={s.number}
              className="fade-up group relative bg-navy-900 hover:bg-navy-800 p-10 transition-colors duration-300"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="absolute top-0 left-10 right-10 h-px bg-gradient-to-r from-transparent via-gold-500/50 to-transparent group-hover:via-gold-400/80 transition-all duration-300" />
              <div aria-hidden className="absolute bottom-4 right-6 text-[7rem] font-black leading-none text-white/5 select-none">
                {s.number}
              </div>
              <p className="text-gold-500 text-sm font-bold tracking-widest mb-5">{s.number}</p>
              <h3 className="text-xl font-bold text-white mb-4 leading-snug">{s.title}</h3>
              <p className="text-navy-300 leading-relaxed text-sm relative z-10">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
