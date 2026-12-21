import { Fragment } from "react"
import useHeroScroll from "../../hooks/useHeroScroll.js"
import Navbar from "../layout/Navbar.jsx"
import BinaryGrid from './BinaryGrid.jsx'
import GiantWord from './GiantWord.jsx'
import HeroFacts from "./HeroFacts.jsx"
import HeroIntro from "./HeroIntro.jsx"
import HeroPhoto from "./HeroPhoto.jsx"

export default function Hero() {
    // out: se ve menos de la mitad del Hero. round: cuántas veces ha vuelto a verse
    const { ref, out, round } = useHeroScroll()
    return (
        <header ref={ref} data-hero={out ? 'out' : 'in'} className="relative isolate h-svh min-h-125 overflow-hidden lg:min-h-155 bg-[radial-gradient(40%_55%_at_50%_60%,var(--glow),transparent_72%)]">
            {/* 1 · Fondo de ceros y unos */}
            <BinaryGrid />

            {/* Al volver, round cambia: React monta todo de nuevo y la entrada se repite */}
            <Fragment key={round}>
                {/* 2 · Palabra gigante, detrás de la foto */}
                <GiantWord />

                {/* 3 · La foto, encima de la palabra */}
                <HeroPhoto />

                {/* 4 · Desvanecido inferior: une el Hero con la sección siguiente */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-4 h-[26%] bg-linear-to-b from-transparent to-bg to-92%" />
                {/* 5 · Barra y textos, delante de todo */}
                <Navbar />
                <HeroIntro />
                <HeroFacts />
            </Fragment>

        </header>
    )
}