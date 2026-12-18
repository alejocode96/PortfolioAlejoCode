const STACK = ['Python', 'JavaScript', 'Power BI', 'n8n', 'Power Automate', 'Agentes IA']

// Un dato: valor grande + explicación corta
function Fact({ value, children, small = false }) {
    return (
        <div className="grid grid-cols-[auto_1fr] items-center gap-3.5 border-t border-line pt-4 short:pt-3">
            <b className={`font-poster leading-[.9] font-normal text-accent ${small ? 'text-[clamp(28px,2.6vw,40px)]' : 'text-[clamp(44px,4.2vw,64px)]'}`}>
                {value}
            </b>
            <span className="font-mono text-[11px] leading-[1.45] font-medium tracking-[.06em] text-soft uppercase">
                {children}
            </span>
        </div>
    )
}

export default function HeroFacts() {
    return (
        <aside className="absolute right-[max(16px,5vw)] bottom-11 z-5 hidden w-[min(22vw,300px)] gap-5 lg:grid short:gap-3.5">
            <p className="flex items-center gap-2 font-mono text-[11.5px] font-medium tracking-[.08em] text-soft uppercase">
                <span className="size-1.75 rounded-full bg-green-500 shadow-[0_0_0_4px_rgb(34_197_94/.18)]" />
                Disponible para nuevos proyectos
            </p>

            <p className="font-display text-[clamp(17px,1.5vw,21px)] leading-tight font-semibold text-balance">
                Software, datos y <em className="text-accent not-italic">automatización con IA</em> aplicados a problemas reales de negocio.
            </p>

            <Fact value="04">áreas: desarrollo, datos, automatización e IA</Fact>
            <Fact value="NODO" small>formador de profesionales en NODO – EAFIT</Fact>

            <ul className="flex flex-wrap gap-1.5 short:hidden">
                {STACK.map((tech) => (
                    <li key={tech} className="rounded-full border border-line bg-panel/70 px-2.25 py-1.25 font-mono text-[11px] font-medium text-soft">{tech}</li>
                ))}
            </ul>
        </aside>
    )
}