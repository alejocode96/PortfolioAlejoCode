import photoDark from '../../assets/hero/foto-oscuro.webp'
import photoLight from '../../assets/hero/foto-claro.webp'

export default function HeroPhoto() {
    return (
        // La foto es estática: nunca se anima
        <figure>
            {/* Camisa blanca en modo claro, negra en modo oscuro */}
            <img src={photoLight} width="895" height="1120" alt='Alejandro Galeano' />
            <img src={photoDark} width="895" height="1120" alt='Alejandro Galeano' />
        </figure>
    )
}