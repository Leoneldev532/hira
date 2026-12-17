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
import { SignIn } from './components/auth/SignIn'
import { SignUp } from './components/auth/SignUp'
import { useRoute } from './lib/useRoute'

export default function App() {
  const route = useRoute()
  if (route === 'register') return <SignUp />
  if (route === 'login') return <SignIn />
  return (
    <>
      <a
        className="absolute -left-[999px] focus:top-3 focus:left-3 focus:z-30 focus:bg-white focus:p-2.5"
        href="#main"
      >
        Aller au contenu
      </a>
      <Header />
      <main id="main" className="overflow-x-clip">
        <Hero />
        <div className="mx-auto w-full max-w-[1240px] overflow-x-clip border-x border-ink-a10 bg-white">
          <HiraSymbol />
          <HowItWorks />
          <Developers />
          <Tracking />
          <Usages />
          <Team />
          <Pricing />
          <Faq />
          <FinalCta />
          <div className="h-12 border-t border-ink-a10 max-[767px]:h-8" />
        </div>
      </main>
      <Footer />
    </>
  )
}
