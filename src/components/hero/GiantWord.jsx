// Palabra gigante detrás de la foto. Es decorativa: el lector de pantalla la salta

export default function GiantWord() {
    return (
        <p aria-hidden="true" className="pointer-events-none absolute top-[max(10svh,72px)] left-1/2 z-1 -translate-x-1/2 -translate-y-[.1em] bg-linear-to-b from-giant-top from-15% to-giant-bottom to-95% bg-clip-text font-poster text-[20vw] pt-[.1em] leading-[.86] whitespace-nowrap text-transparent uppercase select-none lg:top-[max(12svh,84px)] lg:text-[min(20vw,50svh)]">
            Desarrollo
        </p>
    )
}