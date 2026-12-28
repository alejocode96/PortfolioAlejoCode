import { chapters } from '../../data/about.js'
import AboutHeader from './AboutHeader.jsx'
import ChapterCard from './ChapterCard.jsx'
import ChapterCounter from './ChapterCounter.jsx'

export default function AboutSection() {
    // Por ahora siempre el primero; en la fase 3 lo calcula un hook según el scroll
    const active = 0

    return (
        <section id="aboutSection" className='grid gap-[clamp(48px,7vw,96px)] px-[max(16px,5vw)] pt-[clamp(72px,9vw,128px)] pb-[clamp(96px,12vw,160px)]'>
            {/* 1 · Encabezado: etiqueta, título, presentación y datos */}
            <AboutHeader />

            {/* 2 · Dos columnas: el contador fijo a la izquierda y las tarjetas a la derecha */}
            <div className='grid gap-[clamp(28px,5vw,88px)] split:grid-cols-[minmax(0,.72fr)_minmax(0,1.28fr)] split:gap-[clamp(24px,3vw,48px)]'>
                <ChapterCounter active={active} />
                <div className='grid content-start gap-4'>
                    {chapters.map((chapter, index) => (
                        <ChapterCard key={chapter.name} chapter={chapter} index={index} active={index === active} />
                    ))}
                </div>
            </div>
        </section>
    )
}