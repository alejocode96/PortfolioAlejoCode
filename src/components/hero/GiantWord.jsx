import { useEffect, useState } from 'react'

const WORDS = ['Desarrollo', 'Automatizo', 'Analizo', 'Capacito']

// Palabra gigante detrás de la foto. Es decorativa: el lector de pantalla la salta
export default function GiantWord() {
    const [index, setIndex] = useState(0)
    const [hidden, setHidden] = useState(false)

    useEffect(() => {
        // Con «reducir movimiento» la palabra se queda quieta
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) return

        let swapTimer
        const interval = setInterval(() => {
            setHidden(true) // 1. se apaga (0,9 s)
            swapTimer = setTimeout(() => {
                setIndex((i) => (i + 1) % WORDS.length) // 2. cambia mientras no se ve
                setHidden(false) // 3. vuelve a aparecer (0,9 s)
            }, 900)
        }, 4500)

        // Limpieza: detiene los relojes si el componente desaparece
        return () => {
            clearInterval(interval)
            clearTimeout(swapTimer)
        }
    }, [])

    return (
        <p aria-hidden="true" className={`pointer-events-none absolute top-[max(10svh,72px)] left-1/2 z-1 -translate-x-1/2 -translate-y-[.1em] bg-linear-to-b from-giant-top from-15% to-giant-bottom to-95% bg-clip-text font-poster text-[20vw] pt-[.1em] leading-[.86] whitespace-nowrap text-transparent uppercase transition-[opacity,filter] duration-900 ease-in-out select-none lg:top-[max(12svh,84px)] lg:text-[min(20vw,50svh)] motion-safe:animate-giant-in motion-safe:[animation-delay:.15s] motion-safe:hero-out:animate-giant-out ${hidden ? 'opacity-0 blur-[6px]' : ''}`}>
            {WORDS[index]}
        </p>
    )
}