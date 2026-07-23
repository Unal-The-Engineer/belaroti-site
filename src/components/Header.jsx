import { useEffect, useState } from 'react'
import logo from '../assets/logo.png'
import { useLang } from '../LanguageContext'

export default function Header() {
  const { lang, toggle, t } = useLang()
  const [scrolled, setScrolled]   = useState(false)
  const [menuOpen, setMenuOpen]   = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { label: t.nav.about,    href: '#hakkimizda' },
    { label: t.nav.services, href: '#hizmetler'  },
    { label: t.nav.team,     href: '#ekip'        },
    { label: t.nav.gallery,  href: '#galeri'      },
    { label: t.nav.contact,  href: '#iletisim'    },
  ]

  const LangToggle = () => (
    <div className="flex items-center rounded-full border border-navy-200 overflow-hidden text-xs font-bold">
      <button
        onClick={() => lang !== 'en' && toggle()}
        className={`px-3 py-1.5 transition-all ${lang === 'en' ? 'bg-navy-800 text-white' : 'text-navy-400 hover:text-navy-700'}`}
      >
        EN
      </button>
      <button
        onClick={() => lang !== 'tr' && toggle()}
        className={`px-3 py-1.5 transition-all ${lang === 'tr' ? 'bg-navy-800 text-white' : 'text-navy-400 hover:text-navy-700'}`}
      >
        TR
      </button>
    </div>
  )

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/95 backdrop-blur shadow-sm' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        <a href="#hero" className="flex items-center gap-3">
          <img src={logo} alt="BELORATI logo" className="h-16 w-auto" />
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-7">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-navy-700 hover:text-gold-500 transition-colors"
            >
              {l.label}
            </a>
          ))}
          <LangToggle />
          <a
            href="#iletisim"
            className="px-5 py-2 rounded-full bg-navy-800 text-white text-sm font-semibold hover:bg-navy-700 transition-colors shadow-sm"
          >
            {t.nav.cta}
          </a>
        </nav>

        {/* Mobile hamburger */}
        <div className="md:hidden flex items-center gap-3">
          <LangToggle />
          <button
            className="p-2 rounded-lg text-navy-800"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menü"
          >
            <span className={`block w-6 h-0.5 bg-current mb-1.5 transition-all ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block w-6 h-0.5 bg-current mb-1.5 transition-all ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-6 h-0.5 bg-current transition-all ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-6 py-4 flex flex-col gap-4">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="text-base font-medium text-navy-800 hover:text-gold-500 transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#iletisim"
            onClick={() => setMenuOpen(false)}
            className="mt-2 px-5 py-2.5 rounded-full bg-navy-800 text-white text-sm font-semibold text-center"
          >
            {t.nav.cta}
          </a>
        </div>
      )}
    </header>
  )
}
