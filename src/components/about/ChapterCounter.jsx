import { chapters } from "../../data/about";

export default function ChapterCounter({ active }) {
    //El capítulo activo decide qué número y qué tenemos se ven
    const chapter = chapters[active]
    return (
        // En escritorio se queda pegada arriba mientras pasan las tarjetas
        <div className="grid gap-3.5 self-start split:sticky split:top-[12vh] split:gap-4.5">
            <p className="font-script text-[clamp(28px,2.6vw,36px)] leading-none font-bold text-soft split:text-[clamp(32px,min(3vw,5.5svh),50px)]">
                Así trabajo
            </p>

            {/* En el celular cada tarjeta muestra su propio número, por eso esto se oculta */}
            <div className="hidden font-poster text-[clamp(120px,min(15.5vw,34svh),340px)] leading-[.86] tracking-[-.005em] split:block">
                <span className="block bg-linear-to-b from-accent2 via-accent to-[color-mix(in_srgb,var(--accent)_25%,var(--bg))] bg-clip-text pt-[.06em] text-transparent">
                    {chapter.number}
                </span>
            </div>
            <p className="hidden font-mono text-[clamp(13px,min(1vw,1.9svh),16px)] font-medium tracking-[.1em] text-mute uppercase split:block">
                {chapter.caption}
            </p>

            {/* Una rayita por capítulo: se encienden las que ya pasaron */}
            <div aria-hidden="true" className="hidden gap-2 split:flex">
                {chapters.map((item, index) => (
                    <span key={item.name} className={`h-1.25 flex-1 rounded-full transition-colors duration-400 ${index <= active ? 'bg-accent' : 'bg-line'}`}></span>
                ))}
            </div>
            <p className="hidden font-mono text-[clamp(12px,min(.9vw,1.7svh),14px)] font-medium tracking-[.08em] text-mute split:block">
                {/* padStart(2, '0') rellena con un cero a la izquierda: 1 → "01" */}
                <b className="font-medium text-ink">{String(active + 1).padStart(2, '0')}</b> / {String(chapters.length).padStart(2, '0')} · {chapter.name}
            </p>
        </div>
    )
}