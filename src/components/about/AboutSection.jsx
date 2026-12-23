import { chapters } from '../../data/about.js'
import AboutHeader from './AboutHeader.jsx'
import ChapterCard from './ChapterCard.jsx'
import ChapterCounter from './ChapterCounter.jsx'

export default function AboutSection() {
    // Por ahora siempre el primero; en la fase 3 lo calcula un hook según el scroll
    const active = 0

    return (
        <section id="aboutSection">
            {/* 1 · Encabezado: etiqueta, título, presentación y datos */}
            <AboutHeader />

            {/* 2 · Dos columnas: el contador fijo a la izquierda y las tarjetas a la derecha */}
            <div>
                <ChapterCounter active={active} />
                <div>
                    {chapters.map((chapter, index) => (
                        <ChapterCard key={chapter.name} chapter={chapter} index={index} />
                    ))}
                </div>
            </div>
        </section>
    )
}