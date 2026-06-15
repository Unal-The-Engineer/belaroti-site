import { useEffect, useRef } from 'react'

const contacts = [
  {
    name: 'Batuhan Büyükköroğlu',
    role: 'Co-Founder',
    email: 'batuhan@belorati.com',
    phone: '+90 536 067 68 75',
  },
  {
    name: 'Ayberk Katı',
    role: 'Co-Founder',
    email: 'ayberk@belorati.com',
    phone: '+90 530 284 85 63',
  },
]

export default function Contact() {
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
    <section id="iletisim" className="bg-[#F5F7FB] py-24 px-6" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <p className="fade-up text-xs font-semibold tracking-widest uppercase text-gold-500 mb-3 text-center">
          İletişim
        </p>
        <h2 className="fade-up text-4xl md:text-5xl font-bold text-navy-800 text-center mb-4">
          Konuşalım
        </h2>
        <p className="fade-up text-navy-400 text-center max-w-xl mx-auto mb-16 text-lg">
          Projeniz hakkında konuşmak için bize ulaşın. En kısa sürede geri döneceğiz.
        </p>

        <div className="grid sm:grid-cols-2 gap-8 max-w-3xl mx-auto mb-12">
          {contacts.map((c, i) => (
            <div
              key={c.email}
              className="fade-up bg-white rounded-2xl p-8 border border-navy-100 shadow-sm"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <p className="text-xs font-semibold tracking-widest uppercase text-gold-500 mb-2">{c.role}</p>
              <h3 className="text-lg font-bold text-navy-800 mb-5">{c.name}</h3>
              <div className="space-y-3">
                <a
                  href={`mailto:${c.email}`}
                  className="flex items-center gap-3 text-navy-600 hover:text-gold-500 transition-colors text-sm group"
                >
                  <span className="w-9 h-9 rounded-lg bg-navy-50 flex items-center justify-center group-hover:bg-gold-400/10 transition-colors">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                    </svg>
                  </span>
                  {c.email}
                </a>
                <a
                  href={`tel:${c.phone.replace(/\s/g, '')}`}
                  className="flex items-center gap-3 text-navy-600 hover:text-gold-500 transition-colors text-sm group"
                >
                  <span className="w-9 h-9 rounded-lg bg-navy-50 flex items-center justify-center group-hover:bg-gold-400/10 transition-colors">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                    </svg>
                  </span>
                  {c.phone}
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* General info card */}
        <div className="fade-up max-w-3xl mx-auto bg-white rounded-2xl p-8 border border-navy-100 shadow-sm flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
          <div className="w-12 h-12 rounded-xl bg-navy-50 flex items-center justify-center text-gold-500 shrink-0">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
            </svg>
          </div>
          <div>
            <p className="text-navy-400 text-sm mb-1">Web sitesi</p>
            <p className="text-navy-800 font-semibold">belorati.com</p>
          </div>
        </div>
      </div>
    </section>
  )
}
