export default function ChapterCard({ chapter, index, active }) {
    return (
        <article className={`grid content-start gap-4 rounded-[clamp(20px,2.2vw,28px)] border bg-panel p-[clamp(22px,2.6vw,38px)] transition-[opacity,border-color,box-shadow] duration-500 ${active ? 'border-[color-mix(in_srgb,var(--accent)_45%,var(--lime))] shadow-[0_34px_70px_-46px_var(--glow)]' : 'border-line split:opacity-55'}`}>
            {/* Número del celular: en escritorio ya se ve grande en la columna izquierda */}
            <b className="font-poster text-[clamp(72px,22vw,110px)] leading-[.86] font-normal  tracking-[-.005em] text-accent split:hidden">
                {chapter.number}
                <small className="mt-2 block font-mono text-xs font-medium tracking-[.1em] text-mute uppercase">{chapter.caption}</small>
            </b>
            <span className="font-mono text-xs font-medium tracking-[.12em] text-accent2 uppercase">
                {String(index + 1).padStart(2, '0')} — {chapter.name}
            </span>
            <h3 className="font-display text-[clamp(28px,3.4vw,54px)] leading-[1.06] font-semibold tracking-[-.03em] text-balance">
                {chapter.title}
            </h3>
            <p className="max-w-[72ch] text-[clamp(16.5px,1.25vw,18.5px)] leading-[1.6] text-soft">
                {chapter.text}
            </p>

            {/* Los capítulos con puntos muestran una lista; el de herramientas, sus grupos */}
            {chapter.points && (
                <ul>
                    {chapter.points.map(([strong, rest]) => (
                        <li key={strong}>
                            <b>{strong}</b>
                            {rest}
                        </li>
                    ))}
                </ul>
            )}

            {chapter.tools && (
                <div>
                    {chapter.tools.map((row) => (
                        <div key={row.group}>
                            <span>{row.group}</span>
                            <ul>
                                {row.items.map((tool) => (
                                    <li key={tool}>{tool}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            )}
        </article>
    )
}