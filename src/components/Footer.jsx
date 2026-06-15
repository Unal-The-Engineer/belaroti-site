const links = [
  { label: 'Hakkımızda', href: '#hakkimizda' },
  { label: 'Hizmetler',  href: '#hizmetler' },
  { label: 'Ekip',       href: '#ekip' },
  { label: 'Galeri',     href: '#galeri' },
  { label: 'İletişim',   href: '#iletisim' },
]

export default function Footer() {
  return (
    <footer className="bg-navy-800 text-white px-6 py-16">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-10 mb-12">
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start gap-3">
            <a href="#hero" className="flex items-center gap-2">
              <span className="text-2xl font-extrabold tracking-widest text-white">BELO</span>
              <span className="text-2xl font-extrabold tracking-widest text-gold-400">RATI</span>
            </a>
            <p className="text-navy-300 text-sm max-w-xs text-center md:text-left leading-relaxed">
              Danışmanlık • Teknoloji • Performans
            </p>
          </div>

          {/* Nav links */}
          <nav className="flex flex-wrap justify-center md:justify-end gap-x-8 gap-y-3">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-navy-300 hover:text-gold-400 text-sm transition-colors"
              >
                {l.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-navy-600 to-transparent mb-8" />

        {/* Bottom row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-navy-400 text-xs">
          <p>© {new Date().getFullYear()} BELORATI. Tüm hakları saklıdır.</p>
          <p>belorati.com</p>
        </div>
      </div>
    </footer>
  )
}
