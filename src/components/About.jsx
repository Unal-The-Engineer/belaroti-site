import { useEffect, useRef } from 'react'

const stats = [
  { value: '10+', label: 'Tamamlanan Proje' },
  { value: '%30', label: 'Ortalama Maliyet Tasarrufu' },
  { value: '2',   label: 'Uzman Kurucu' },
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
        {/* Section label */}
        <p className="fade-up text-xs font-semibold tracking-widest uppercase text-gold-500 mb-3">
          Hakkımızda
        </p>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left: text */}
          <div>
            <h2 className="fade-up text-4xl md:text-5xl font-bold text-navy-800 leading-tight mb-6">
              Sürdürülebilir Mükemmelliğe<br />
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
              className="fade-up inline-flex items-center gap-2 text-navy-800 font-semibold hover:text-gold-500 transition-colors"
            >
              Hizmetlerimizi İnceleyin
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>

          {/* Right: stats + accent card */}
          <div className="fade-up">
            <div className="bg-white rounded-3xl p-10 shadow-sm border border-navy-100/50">
              <div className="grid grid-cols-3 gap-6 mb-10">
                {stats.map((s) => (
                  <div key={s.label} className="text-center">
                    <div className="text-3xl font-extrabold gradient-text">{s.value}</div>
                    <div className="text-xs text-navy-400 mt-1 leading-tight">{s.label}</div>
                  </div>
                ))}
              </div>
              {/* Accent divider */}
              <div className="h-px bg-gradient-to-r from-transparent via-gold-400/40 to-transparent mb-10" />
              {/* Approach pillars */}
              <ul className="space-y-4">
                {[
                  { icon: '◈', text: 'Veri odaklı süreç analizi' },
                  { icon: '◈', text: 'Mühendislik temelli çözümler' },
                  { icon: '◈', text: 'Dijital dönüşüm & otomasyon' },
                  { icon: '◈', text: 'Sürdürülebilir performans kültürü' },
                ].map((item) => (
                  <li key={item.text} className="flex items-center gap-3 text-navy-600 text-sm">
                    <span className="text-gold-500 text-base">{item.icon}</span>
                    {item.text}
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
