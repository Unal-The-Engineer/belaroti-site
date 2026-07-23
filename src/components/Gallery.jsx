import { useEffect, useRef } from 'react'
import { useLang } from '../LanguageContext'

import fab1 from '../assets/fab1.png'
import fab2 from '../assets/fab2.png'
import fab3 from '../assets/fab3.png'
import fab4 from '../assets/fab4.png'
import fab5 from '../assets/fab5.png'
import ofis1 from '../assets/ofis1.png'
import ofis2 from '../assets/ofis2.png'

const photos = [fab1, fab2, ofis1, fab3, fab4, ofis2, fab5]

export default function Gallery() {
  const { t } = useLang()
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.05 }
    )
    ref.current?.querySelectorAll('.fade-up').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="galeri" className="bg-white py-24 px-6" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <div className="fade-up flex items-center gap-4 mb-4">
          <div className="h-px w-8 bg-gold-500" />
          <p className="text-xs font-semibold tracking-widest uppercase text-gold-500">{t.gallery.label}</p>
        </div>
        <h2 className="fade-up text-4xl md:text-5xl font-bold text-navy-800 mb-4">{t.gallery.h2}</h2>
        <p className="fade-up text-navy-400 max-w-xl mb-16 text-lg">{t.gallery.sub}</p>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
          {photos.map((src, i) => (
            <div
              key={i}
              className="fade-up break-inside-avoid rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <img
                src={src}
                alt={t.gallery.alts[i]}
                className="w-full h-auto object-cover"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
