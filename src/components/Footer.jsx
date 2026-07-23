import { useLang } from '../LanguageContext'

export default function Footer() {
  const { t } = useLang()

  const links = [
    { label: t.nav.about,    href: '#hakkimizda' },
    { label: t.nav.services, href: '#hizmetler'  },
    { label: t.nav.team,     href: '#ekip'        },
    { label: t.nav.gallery,  href: '#galeri'      },
    { label: t.nav.contact,  href: '#iletisim'    },
  ]

  return (
    <footer className="bg-navy-800 text-white px-6 py-16">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-10 mb-12">
          <div className="flex flex-col items-center md:items-start gap-3">
            <a href="#hero" className="flex items-center gap-2">
              <span className="text-2xl font-extrabold tracking-widest text-white">BELO</span>
              <span className="text-2xl font-extrabold tracking-widest text-gold-400">RATI</span>
            </a>
            <p className="text-navy-300 text-sm text-center md:text-left leading-relaxed">
              {t.footer.tagline}
            </p>
          </div>
          <nav className="flex flex-wrap justify-center md:justify-end gap-x-8 gap-y-3">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="text-navy-300 hover:text-gold-400 text-sm transition-colors">
                {l.label}
              </a>
            ))}
          </nav>
        </div>
        <div className="h-px bg-gradient-to-r from-transparent via-navy-600 to-transparent mb-8" />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-navy-400 text-xs">
          <p>© {new Date().getFullYear()} BELORATI. {t.footer.rights}</p>
          <p>belorati.com</p>
        </div>
      </div>
    </footer>
  )
}
