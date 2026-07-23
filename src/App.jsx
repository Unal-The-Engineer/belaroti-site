import { LanguageProvider } from './LanguageContext'
import Header  from './components/Header'
import Hero     from './components/Hero'
import About    from './components/About'
import Services from './components/Services'
import Team     from './components/Team'
import Gallery  from './components/Gallery'
import Contact  from './components/Contact'
import Footer   from './components/Footer'

export default function App() {
  return (
    <LanguageProvider>
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Team />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </LanguageProvider>
  )
}
