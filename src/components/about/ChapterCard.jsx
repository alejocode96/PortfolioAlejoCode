export default function ChapterCard({ chapter, index, active }) {
    return (
        <article className={`grid content-start gap-[clamp(12px,1.8svh,16px)] rounded-[clamp(20px,2.2vw,28px)] border bg-panel p-[clamp(20px,min(2.2vw,3.6svh),36px)] transition-[opacity,border-color,box-shadow] duration-500 ${active ? 'border-[color-mix(in_srgb,var(--accent)_45%,var(--line))] shadow-[0_34px_70px_-46px_var(--glow)]' : 'border-line split:opacity-55'}`}>
            {/* Número del celular: en escritorio ya se ve grande en la columna izquierda */}
            <b className="font-poster text-[clamp(72px,22vw,110px)] leading-[.86] font-normal  tracking-[-.005em] text-accent split:hidden">
                {chapter.number}
                <small className="mt-2 block font-mono text-xs font-medium tracking-[.1em] text-mute uppercase">{chapter.caption}</small>
            </b>
            <span className="font-mono text-xs font-medium tracking-[.12em] text-accent2 uppercase">
                {String(index + 1).padStart(2, '0')} — {chapter.name}
            </span>
            <h3 className="font-display text-[clamp(26px,min(2.8vw,5svh),46px)] leading-[1.06] font-semibold tracking-[-.03em] text-balance">
                {chapter.title}
            </h3>
            <p className="max-w-[72ch] text-[clamp(15px,min(1.1vw,2.1svh),17.5px)] leading-[1.6] text-soft">
                {chapter.text}
            </p>

            {/* Los capítulos con puntos muestran una lista; el de herramientas, sus grupos */}
            {/* Con exactamente 3 puntos y pantalla ancha, van en 3 columnas */}
            {chapter.points && (
                <ul className={`grid gap-2.5 min-[601px]:grid-cols-2 ${chapter.points.length === 3 ? 'min-[1280px]:grid-cols-3' : ''}`}>
                    {chapter.points.map(([strong, rest]) => (
                        <li key={strong} className="rounded-2xl border border-line bg-bg2 px-4 py-3.5 text-[clamp(14.5px,min(1vw,1.95svh),16px)] leading-[1.5] text-soft before:mb-2 before:block before:h-0.75 before:w-5.5 before:rounded-full before:bg-accent">
                            <b className="font-semibold text-ink">{strong}</b>
                            {rest}
                        </li>
                    ))}
                </ul>
            )}

            {/* Cada grupo: en el celular, nombre arriba y herramientas abajo; en escritorio, dos columnas */}
            {chapter.tools && (
                <div className="grid gap-2.5 split:max-[1279px]:grid-cols-2">
                    {chapter.tools.map((row) => (
                        <div key={row.group} className="grid content-start gap-2 rounded-2xl border border-line bg-bg2 px-4 py-3 min-[1280px]:grid-cols-[140px_minmax(0,1fr)] min-[1280px]:items-center min-[1280px]:gap-3">
                            <span className="font-mono text-[11px] font-medium tracking-[.1em] text-mute uppercase">{row.group}</span>
                            <ul className="flex flex-wrap gap-2">
                                {row.items.map((tool) => (
                                    <li key={tool} className="rounded-full border border-line bg-panel px-2.75 py-1.5 font-mono text-xs font-medium whitespace-nowrap text-soft">{tool}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            )}
        </article>
    )
}