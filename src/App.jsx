import AboutSection from "./components/about/AboutSection.jsx"
import Hero from "./components/hero/Hero.jsx"

export default function App() {
  return (
    <>
      <Hero />
      <AboutSection />

      {/* Sección temporal: solo para ver cómo se une «Sobre mí» con lo que sigue */}
      <section id="mySoluctionSection" className="grid min-h-[70svh] content-start gap-4 border-t border-line px-[max(16px,5vw)] py-[clamp(56px,7vw,96px)]">
        <p className="font-mono text-sm text-accent">02 · Soluciones</p>
        <p className="font-display text-[clamp(28px,3vw,44px)] leading-tight font-semibold tracking-tight text-mute">Aquí irá la siguiente sección.</p>
      </section>
    </>
  )
}