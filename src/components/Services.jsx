import { useEffect, useRef } from 'react'

const services = [
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0H3" />
      </svg>
    ),
    title: 'Süreç Analizi',
    desc: 'Üretim hattınızdaki kayıp noktalarını, darboğazları ve verimsizlikleri tespit etmek için kapsamlı analiz ve yerinde gözlem gerçekleştiriyoruz. Sorunun köküne inip somut iyileştirme önerileri sunuyoruz.',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5M9 11.25v1.5M12 9v3.75m3-6v6" />
      </svg>
    ),
    title: 'Dijital Takip & Görünürlük',
    desc: 'Operasyonlarınızı gerçek zamanlı izleyen dijital altyapılar kuruyoruz. OEE takibi, duruş analizi ve üretim panoları ile yöneticilere ve operatörlere anlık karar desteği sağlıyoruz.',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'Maliyet İyileştirme',
    desc: 'Tedarik zinciri ve fason üretim alternatifleri analiz ederek bileşen ve malzeme maliyetlerinizi düşürüyoruz. Kaliteden ödün vermeksizin optimum maliyet yapısına ulaşmanız için yol haritası çiziyoruz.',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 004.486-6.336l-3.276 3.277a3.004 3.004 0 01-2.25-2.25l3.276-3.276a4.5 4.5 0 00-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437l1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008z" />
      </svg>
    ),
    title: 'Danışmanlık & Mühendislik',
    desc: 'Elektrik ve mekanik mühendisliği uzmanlığımızla teknik danışmanlık, proje yönetimi ve sistem tasarımı hizmetleri sunuyoruz. Karmaşık mühendislik problemleriniz için pratik ve uygulanabilir çözümler üretiyoruz.',
  },
]

export default function Services() {
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.1 }
    )
    ref.current?.querySelectorAll('.fade-up').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="hizmetler" className="bg-white py-24 px-6" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <p className="fade-up text-xs font-semibold tracking-widest uppercase text-gold-500 mb-3 text-center">
          Hizmetler
        </p>
        <h2 className="fade-up text-4xl md:text-5xl font-bold text-navy-800 text-center mb-4">
          Ne Sunuyoruz?
        </h2>
        <p className="fade-up text-navy-400 text-center max-w-xl mx-auto mb-16 text-lg">
          Her hizmetimiz, ölçülebilir sonuçlar üretmek için tasarlanmıştır.
        </p>

        <div className="grid sm:grid-cols-2 gap-8">
          {services.map((s, i) => (
            <div
              key={s.title}
              className="fade-up group relative bg-white rounded-2xl p-8 border border-navy-100 shadow-sm hover:shadow-md hover:border-gold-400/40 transition-all duration-300"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              {/* Subtle top accent line */}
              <div className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-gold-400/30 to-transparent group-hover:via-gold-400/70 transition-all" />

              <div className="w-12 h-12 rounded-xl bg-navy-50 flex items-center justify-center text-gold-500 mb-5">
                {s.icon}
              </div>
              <h3 className="text-xl font-bold text-navy-800 mb-3">{s.title}</h3>
              <p className="text-navy-500 leading-relaxed text-sm">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
