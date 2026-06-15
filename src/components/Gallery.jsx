import { useEffect, useRef } from 'react'

import fab1 from '../assets/fab1.png'
import fab2 from '../assets/fab2.png'
import fab3 from '../assets/fab3.png'
import fab4 from '../assets/fab4.png'
import fab5 from '../assets/fab5.png'
import ofis1 from '../assets/ofis1.png'
import ofis2 from '../assets/ofis2.png'

const photos = [
  { src: fab1, alt: 'Üretim hattı izleme sistemi' },
  { src: fab2, alt: 'Elektrik panosu çalışması' },
  { src: ofis1, alt: 'Ofis ortamı' },
  { src: fab3, alt: 'Fabrika sahası' },
  { src: fab4, alt: 'Üretim ekipmanları' },
  { src: ofis2, alt: 'Proje toplantısı' },
  { src: fab5, alt: 'Operasyonel analiz' },
]

export default function Gallery() {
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
        <p className="fade-up text-xs font-semibold tracking-widest uppercase text-gold-500 mb-3 text-center">
          Galeri
        </p>
        <h2 className="fade-up text-4xl md:text-5xl font-bold text-navy-800 text-center mb-4">
          Sahadan Kareler
        </h2>
        <p className="fade-up text-navy-400 text-center max-w-xl mx-auto mb-16 text-lg">
          Gerçek projelerde, gerçek ortamlarda çalışıyoruz.
        </p>

        {/* Masonry-like grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
          {photos.map((photo, i) => (
            <div
              key={i}
              className="fade-up break-inside-avoid rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <img
                src={photo.src}
                alt={photo.alt}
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
