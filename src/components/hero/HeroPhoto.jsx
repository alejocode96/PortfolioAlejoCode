import { useState } from 'react'
import photoDark from '../../assets/hero/foto-oscuro.webp'
import photoLight from '../../assets/hero/foto-claro.webp'

export default function HeroPhoto() {
    // La animación espera a que la foto termine de descargar; si no, pasaría sin verse
    const [loaded, setLoaded] = useState(false)

    // La foto del otro tema está oculta (offsetParent es null): solo cuenta la que se ve
    function handleLoad(event) {
        const img = event.currentTarget
        // decode() espera a que la foto esté lista para pintarse, así la animación no se salta cuadros
        if (img.offsetParent) img.decode().then(() => setLoaded(true))
    }

    return (
        // Aparece y se desvanece despacio, al cargar y al salir del Hero
        <figure className={`absolute bottom-[27%] left-1/2 z-3 aspect-[895/1120] h-[min(62%,500px)] max-w-full -translate-x-1/2 [mask-image:linear-gradient(#000_55%,transparent_95%),linear-gradient(90deg,transparent,#000_15%,#000_85%,transparent)] [mask-composite:intersect] md:h-[min(60%,640px)] lg:bottom-0 lg:h-[min(88%,1300px,70vw)] ${loaded ? 'motion-safe:animate-photo-in' : 'motion-safe:opacity-0'} motion-safe:hero-out:animate-photo-out`}>
            {/* Camisa blanca en modo claro, negra en modo oscuro */}
            <img src={photoLight} width="895" height="1120" alt="Alejandro Galeano" fetchPriority="high" onLoad={handleLoad} className="size-full object-cover object-top [filter:var(--photo-filter)] dark:hidden" />
            <img src={photoDark} width="895" height="1120" alt="Alejandro Galeano" fetchPriority="high" onLoad={handleLoad} className="hidden size-full object-cover object-top [filter:var(--photo-filter)] dark:block" />
        </figure>
    )
}
