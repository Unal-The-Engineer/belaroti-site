import { useEffect, useRef } from 'react'

const services = [
  {
    number: '01',
    title: 'Süreç Analizi',
    desc: 'Üretim hattınızdaki kayıp noktalarını, darboğazları ve verimsizlikleri tespit etmek için kapsamlı analiz ve yerinde gözlem gerçekleştiriyoruz. Sorunun köküne inip somut iyileştirme önerileri sunuyoruz.',
  },
  {
    number: '02',
    title: 'Dijital Takip & Görünürlük',
    desc: 'Operasyonlarınızı gerçek zamanlı izleyen dijital altyapılar kuruyoruz. OEE takibi, duruş analizi ve üretim panoları ile yöneticilere ve operatörlere anlık karar desteği sağlıyoruz.',
  },
  {
    number: '03',
    title: 'Maliyet İyileştirme',
    desc: 'Tedarik zinciri ve fason üretim alternatifleri analiz ederek bileşen ve malzeme maliyetlerinizi düşürüyoruz. Kaliteden ödün vermeksizin optimum maliyet yapısına ulaşmanız için yol haritası çiziyoruz.',
  },
  {
    number: '04',
    title: 'Danışmanlık & Mühendislik',
    desc: 'Elektrik ve mekanik mühendisliği uzmanlığımızla teknik danışmanlık, proje yönetimi ve sistem tasarımı hizmetleri sunuyoruz. Karmaşık mühendislik problemleriniz için pratik ve uygulanabilir çözümler üretiyoruz.',
  },
]

export default function Services() {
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

        {/* Section header */}
        <div className="mb-16">
          <div className="fade-up flex items-center gap-4 mb-4">
            <div className="h-px w-8 bg-gold-500" />
            <p className="text-xs font-semibold tracking-widest uppercase text-gold-400">Hizmetler</p>
          </div>
          <h2 className="fade-up text-4xl md:text-5xl font-bold text-white leading-tight">
            Ne Sunuyoruz?
          </h2>
        </div>

        {/* Cards grid */}
        <div className="grid sm:grid-cols-2 gap-px bg-white/10 rounded-2xl overflow-hidden">
          {services.map((s, i) => (
            <div
              key={s.number}
              className="fade-up group relative bg-navy-900 hover:bg-navy-800 p-10 transition-colors duration-300"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              {/* Top gold accent line */}
              <div className="absolute top-0 left-10 right-10 h-px bg-gradient-to-r from-transparent via-gold-500/50 to-transparent group-hover:via-gold-400/80 transition-all duration-300" />

              {/* Large background ordinal */}
              <div
                aria-hidden
                className="absolute bottom-4 right-6 text-[7rem] font-black leading-none text-white/5 select-none group-hover:text-white/8 transition-colors"
              >
                {s.number}
              </div>

              {/* Visible number */}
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
