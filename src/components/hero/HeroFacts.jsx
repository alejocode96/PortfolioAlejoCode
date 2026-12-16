const STACK = ['Python', 'JavaScript', 'Power BI', 'n8n', 'Power Automate', 'Agentes IA']

// Un dato: valor grande + explicación corta
function Fact({ value, children }) {
    return (
        <div>
            <b>{value}</b>
            <span>{children}</span>
        </div>
    )
}

export default function HeroFacts() {
    return (
        <aside>
            <p>
                Disponible para nuevos proyectos
            </p>

            <p>
                Software, datos y <em>automatización con IA</em> aplicados a problemas reales de negocio.
            </p>

            <Fact value="04">áreas: desarrollo, datos, automatización e IA</Fact>
            <Fact value="NODO">formador de profesionales en NODO – EAFIT</Fact>

            <ul>
                {STACK.map((tech) => (
                    <li key={tech}>{tech}</li>
                ))}
            </ul>
        </aside>
    )
}