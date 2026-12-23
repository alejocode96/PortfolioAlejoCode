import { aboutMeta } from "../../data/about";

export default function AboutHeader() {
    return (
        <header className="grid gap-[clamp(22px,3vw,36px)]">
            <p className="flex items-center gap-3 font-mono text-xs leading-none font-medium tracking-[.14em] text-accent2 uppercase before:h-px before:w-8 before:bg-current">
                01 · Sobre mí
            </p>
            <h2 className="max-w-[19ch] font-display text-[clamp(42px,6.6vw,100px)] leading-[.98] font-semibold tracking-[-.04em] text-balance">
                Tecnología que <em className="text-accent not-italic">simplifica</em> la operación de un negocio.
            </h2>

            {/* La línea de arriba la dibuja ::before (así en la fase 4 puede animarse) */}
            <div className="relative grid items-start gap-[clamp(24px,5vw,80px)] pt-[clamp(22px,3vw,32px)] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-line split:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] split:items-end">
                <p className="max-w-[60ch] text-[clamp(17px,1.35vw,20px)] leading-[1.6] text-soft">
                    Soy <b className="font-semibold text-ink">Alejandro Galeano, Ingeniero de Sistemas</b>. Combino desarrollo full stack, análisis de datos, automatización e IA aplicada para convertir procesos manuales y datos dispersos en <b className="font-semibold text-ink">soluciones que funcionan solas</b>. Además, <b className="font-semibold text-ink">formo personas y equipos</b> para que apliquen estas herramientas en su propio trabajo.
                </p>
                {/* dl = lista de definiciones: cada dato es un par dt (nombre) + dd (valor) */}
                <dl className="grid grid-cols-1 gap-x-6 gap-y-4.5 min-[341px]:grid-cols-2 min-[1101px]:grid-cols-3 ">
                    {aboutMeta.map((item) => (
                        <div key={item.label} className="grid gap-1">
                            <dt className="font-mono text-[11px] font-medium tracking-[.12em] text-mute uppercase">{item.label}</dt>
                            <dd className={`font-display text-[15.5px] leading-[1.35] font-semibold ${item.live ? 'flex items-center gap-2 before:size-2 before:flex-none before:rounded-full before:bg-green-500 before:shadow-[0_0_0_4px_rgb(34_197_94/.18)]' : ''}`}>{item.value}</dd>
                        </div>
                    ))}
                </dl>
            </div>
        </header>
    )
}