import { useEffect, useRef } from 'react'

const stats = [
  { value: '10+', label: 'Tamamlanan Proje' },
  { value: '%30', label: 'Ort. Maliyet Tasarrufu' },
  { value: '2',   label: 'Uzman Kurucu' },
]

const pillars = [
  'Veri odaklı süreç analizi',
  'Mühendislik temelli çözümler',
  'Dijital dönüşüm & otomasyon',
  'Sürdürülebilir performans kültürü',
]

export default function About() {
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.15 }
    )
    ref.current?.querySelectorAll('.fade-up').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="hakkimizda" className="bg-[#F5F7FB] py-24 px-6" ref={ref}>
      <div className="max-w-7xl mx-auto">

        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left: text */}
          <div>
            <div className="fade-up flex items-center gap-4 mb-4">
              <div className="h-px w-8 bg-gold-500" />
              <p className="text-xs font-semibold tracking-widest uppercase text-gold-500">Hakkımızda</p>
            </div>

            <h2 className="fade-up text-4xl md:text-5xl font-bold text-navy-800 leading-tight mb-6">
              Sürdürülebilir<br />Mükemmelliğe
              <br />
              <span className="gradient-text">Ortak Oluyoruz</span>
            </h2>
            <p className="fade-up text-navy-500 text-lg leading-relaxed mb-6">
              BELORATI, üretim ve operasyon süreçlerinde sürdürülebilir mükemmelliği hedefleyen
              işletmelere danışmanlık ve teknoloji çözümleri sunmaktadır.
            </p>
            <p className="fade-up text-navy-500 text-lg leading-relaxed mb-8">
              Dijital dönüşüm, mühendislik uzmanlığı ve veri odaklı süreç optimizasyonu
              yaklaşımımızla; görünmeyen kayıpların azaltılmasına, operasyonel görünürlüğün
              artırılmasına ve performansın sürdürülebilir şekilde geliştirilmesine katkı
              sağlıyoruz.
            </p>
            <a
              href="#hizmetler"
              className="fade-up inline-flex items-center gap-2 text-navy-800 font-semibold hover:text-gold-500 transition-colors group"
            >
              Hizmetlerimizi İnceleyin
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>

          {/* Right: stats + pillars */}
          <div className="fade-up">
            {/* Stats — dark card */}
            <div className="bg-navy-800 rounded-2xl p-8 mb-6">
              <div className="grid grid-cols-3 gap-4">
                {stats.map((s, i) => (
                  <div key={s.label} className={`text-center ${i < 2 ? 'border-r border-white/10' : ''}`}>
                    <div className="text-3xl font-extrabold text-gold-400 mb-1">{s.value}</div>
                    <div className="text-[11px] text-navy-300 leading-tight">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Pillars — light card */}
            <div className="bg-white rounded-2xl p-8 border border-navy-100/50">
              <p className="text-xs font-semibold tracking-widest uppercase text-gold-500 mb-5">Yaklaşımımız</p>
              <ul className="space-y-3">
                {pillars.map((item) => (
                  <li key={item} className="flex items-center gap-4 text-navy-700 text-sm">
                    <span className="shrink-0 w-1 h-4 rounded-full bg-gold-400" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
