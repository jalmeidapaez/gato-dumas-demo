import Navbar from '../components/layout/Navbar'
import Hero from '../components/landing/Hero'
import Features from '../components/landing/Features'
import CTASection from '../components/landing/CTASection'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#F4F7FB]">
      <Navbar />
      <Hero />
      <Features />
      <CTASection />
      <footer className="border-t border-slate-100 py-8 text-center text-sm text-slate-400">
        🍳 GatoDumasAI — Demo de agente comercial con IA
      </footer>
    </div>
  )
}
