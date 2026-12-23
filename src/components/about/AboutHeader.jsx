import { aboutMeta } from "../../data/about";

export default function AboutHeader() {
    return (
        <header>
            <p>01 · Sobre mí</p>
            <h2>
                Tecnología que <em>simplifica</em> la operación de un negocio.
            </h2>

            <div>
                <p>
                    Soy <b>Alejandro Galeano, Ingeniero de Sistemas</b>. Combino desarrollo full stack, análisis de datos, automatización e IA aplicada para convertir procesos manuales y datos dispersos en <b>soluciones que funcionan solas</b>. Además, <b>formo personas y equipos</b> para que apliquen estas herramientas en su propio trabajo.
                </p>
                {/* dl = lista de definiciones: cada dato es un par dt (nombre) + dd (valor) */}
                <dl>
                    {aboutMeta.map((item) => (
                        <div key={item.label}>
                            <dt>{item.label}</dt>
                            <dd>{item.value}</dd>
                        </div>
                    ))}
                </dl>
            </div>
        </header>
    )
}