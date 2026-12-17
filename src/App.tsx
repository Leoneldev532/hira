import { Header } from './components/layout/Header'
import { Footer } from './components/layout/Footer'
import { Hero } from './components/hero/Hero'
import { HowItWorks } from './components/how/HowItWorks'
import { Developers } from './components/developers/Developers'
import { Tracking } from './components/tracking/Tracking'
import { Usages } from './components/usages/Usages'
import { Team } from './components/team/Team'
import { Pricing } from './components/pricing/Pricing'
import { Faq } from './components/faq/Faq'
import { FinalCta } from './components/final/FinalCta'
import { HiraSymbol } from './components/ui/HiraMark'

export default function App() {
  return (
    <>
      <a className="skip" href="#main">
        Aller au contenu
      </a>
      <Header />
      <main id="main">
        <Hero />
        <div className="fr">
          <HiraSymbol />
          <HowItWorks />
          <Developers />
          <Tracking />
          <Usages />
          <Team />
          <Pricing />
          <Faq />
          <FinalCta />
          <div className="end" />
        </div>
      </main>
      <Footer />
    </>
  )
}
