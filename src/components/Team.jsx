import { useEffect, useRef } from 'react'

const team = [
  {
    name: 'Batuhan Büyükköroğlu',
    role: 'Co-Founder',
    title: 'MSc. Electrical Engineer',
    email: 'batuhan@belorati.com',
    phone: '+90 536 067 68 75',
    initial: 'B',
  },
  {
    name: 'Ayberk Katı',
    role: 'Co-Founder',
    title: 'Mechanical Engineer',
    email: 'ayberk@belorati.com',
    phone: '+90 530 284 85 63',
    initial: 'A',
  },
]

export default function Team() {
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
    <section id="ekip" className="bg-[#F5F7FB] py-24 px-6" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <p className="fade-up text-xs font-semibold tracking-widest uppercase text-gold-500 mb-3 text-center">
          Ekip
        </p>
        <h2 className="fade-up text-4xl md:text-5xl font-bold text-navy-800 text-center mb-4">
          Kurucularımız
        </h2>
        <p className="fade-up text-navy-400 text-center max-w-xl mx-auto mb-16 text-lg">
          Mühendislik temelli bakış açısı ve saha deneyimiyle her projede yanınızdayız.
        </p>

        <div className="grid sm:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {team.map((person, i) => (
            <div
              key={person.name}
              className="fade-up bg-white rounded-2xl p-8 border border-navy-100 shadow-sm hover:shadow-md transition-all text-center"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              {/* Avatar */}
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-navy-800 to-navy-600 flex items-center justify-center text-3xl font-extrabold text-gold-400 mx-auto mb-5 shadow-lg">
                {person.initial}
              </div>

              <div className="inline-block mb-3 px-3 py-1 rounded-full bg-gold-400/10 text-gold-600 text-xs font-semibold tracking-wide">
                {person.role}
              </div>

              <h3 className="text-xl font-bold text-navy-800 mb-1">{person.name}</h3>
              <p className="text-navy-400 text-sm mb-6">{person.title}</p>

              <div className="space-y-3 text-sm">
                <a
                  href={`mailto:${person.email}`}
                  className="flex items-center justify-center gap-2 text-navy-600 hover:text-gold-500 transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                  </svg>
                  {person.email}
                </a>
                <a
                  href={`tel:${person.phone.replace(/\s/g, '')}`}
                  className="flex items-center justify-center gap-2 text-navy-600 hover:text-gold-500 transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                  </svg>
                  {person.phone}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
