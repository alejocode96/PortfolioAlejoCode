import Navbar from "../layout/Navbar.jsx"
import BinaryGrid from './BinaryGrid.jsx'
import GiantWord from './GiantWord.jsx'
import HeroFacts from "./HeroFacts.jsx"
import HeroIntro from "./HeroIntro.jsx"
import HeroPhoto from "./HeroPhoto.jsx"

export default function Hero() {
    return (
        <header className="relative h-svh">
            {/* 1 · Fondo de ceros y unos */}
            <BinaryGrid />
            {/* 2 · Palabra gigante, detrás de la foto */}
            <GiantWord />

            {/* 3 · La foto, encima de la palabra */}
            <HeroPhoto />

            {/* 5 · Barra y textos, delante de todo */}
            <Navbar />
            <HeroIntro />
            <HeroFacts />
        </header>
    )
}