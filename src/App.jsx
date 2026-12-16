import Hero from "./components/hero/Hero.jsx"

export default function App() {
  return (
    <>
      <Hero />

      {/* Sección temporal: solo para ver cómo se une el Hero con lo que sigue */}
      <section id="aboutSection" className="px-[max(16px,5vw)] py-30">
        <p className="mb-5 font-mono text-sm text-accent">01 · Sobre mí</p>
        <p className="max-w-[22ch] font-display text-[clamp(30px,4.2vw,56px)] leading-tight font-medium tracking-tight text-balance">
          Convierto procesos lentos en <span className="text-accent">sistemas que trabajan solos</span>, con código, datos e IA.
        </p>
      </section>
      <div className="h-[70vh]" />
    </>
  )
}