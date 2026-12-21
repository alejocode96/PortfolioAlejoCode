import { ArrowDown } from 'lucide-react'

export default function HeroIntro() {
    return (
        <div className="absolute inset-x-[max(16px,5vw)] bottom-7 z-5 grid justify-items-start gap-2.5 lg:right-auto lg:bottom-11 lg:w-[min(30vw,420px)] lg:gap-3 short:gap-2  motion-safe:hero-out:animate-rise-out">
            <p className="hidden font-mono text-xs font-medium tracking-[.08em] text-soft uppercase lg:block short:text-[11px] motion-safe:animate-rise motion-safe:[animation-delay:.3s]">
                Desarrollo · Datos · Automatización · IA
            </p>

            <p className="-mb-0.5 origin-left -rotate-4 font-script text-[clamp(30px,3vw,46px)] leading-[.9] font-bold motion-safe:animate-rise motion-safe:[animation-delay:.45s]">
                Hola, soy
            </p>

            <h1 className="font-poster text-[clamp(46px,min(14vw,10svh),72px)] leading-[.86] uppercase [text-shadow:0_2px_30px_var(--bg)] lg:text-[clamp(50px,min(6vw,10.5svh),100px)] motion-safe:animate-rise motion-safe:[animation-delay:.55s]">
                Alejandro
                <span className="block text-transparent [-webkit-text-stroke:1.5px_var(--ink)]">
                    Galeano<span className="text-accent [-webkit-text-stroke:0]">.</span>
                </span>
            </h1>

            <p className="rounded-md bg-accent px-3.5 pt-2 pb-1.75 font-display text-[clamp(15px,1.4vw,20px)] leading-none font-bold tracking-[.02em] text-white uppercase shadow-[0_14px_30px_-14px_var(--accent)] motion-safe:animate-rise motion-safe:[animation-delay:.7s]">
                Ingeniero de Sistemas
            </p>

            <p className="hidden max-w-[40ch] text-[clamp(14px,1.02vw,15.5px)] text-soft lg:block motion-safe:animate-rise motion-safe:[animation-delay:.8s]">
                Combino <b className="font-semibold text-ink">desarrollo full stack, análisis de datos, automatización e IA aplicada</b> para
                construir soluciones que simplifican la operación.
            </p>

            <div className="flex flex-wrap gap-2.5 motion-safe:animate-rise motion-safe:[animation-delay:.9s]">
                <a href="#mySoluctionSection" className="inline-flex items-center gap-2.5 rounded-[10px] bg-ink px-5 py-3 text-[15px] font-semibold text-bg transition duration-300 ease-out-soft hover:-translate-y-0.5 hover:shadow-[0_12px_26px_-12px_var(--accent)]" >
                    Ver proyectos <ArrowDown size={16} />
                </a>
                <a href="#contactSection" className="hidden items-center rounded-[10px] border border-line bg-panel/75 px-5 py-3 text-[15px] font-semibold backdrop-blur-sm transition duration-300 ease-out-soft hover:-translate-y-0.5 hover:shadow-[0_12px_26px_-12px_var(--accent)] lg:inline-flex" >
                    Hablemos
                </a>
            </div>

            <p className="hidden items-center gap-2 font-mono text-[11px] font-medium tracking-[.07em] text-mute uppercase before:size-1.5 before:rounded-full before:bg-accent lg:flex motion-safe:animate-rise motion-safe:[animation-delay:1s]">
                Medellín, Colombia · Remoto
            </p>
        </div>
    )
}