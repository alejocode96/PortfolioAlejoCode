import { chapters } from "../../data/about";

export default function ChapterCounter({ active }) {
    //El capítulo activo decide qué número y qué tenemos se ven
    const chapter = chapters[active]
    return (
        <div>
            <p>Así trabajo</p>
            <div>
                <span>{chapter.number}</span>
            </div>
            <p>{chapter.caption}</p>

            {/* Una rayita por capítulo: se encienden las que ya pasaron */}
            <div aria-hidden="true">
                {chapters.map((item) => (
                    <span key={item.name}>—</span>
                ))}
            </div>
            <p>
                {/* padStart(2, '0') rellena con un cero a la izquierda: 1 → "01" */}
                <b>{String(active + 1).padStart(2, '0')}</b> / {String(chapters.length).padStart(2, '0')} · {chapter.name}
            </p>
        </div>
    )
}