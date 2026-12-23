export default function ChapterCard({ chapter, index }) {
    return (
        <article>
            <b>
                {chapter.number}
                <small>{chapter.caption}</small>
            </b>
            <span>{String(index + 1).padStart(2, '0')} — {chapter.name}</span>
            <h3>{chapter.title}</h3>
            <p>{chapter.text}</p>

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