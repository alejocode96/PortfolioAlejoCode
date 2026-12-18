import photoDark from '../../assets/hero/foto-oscuro.webp'
import photoLight from '../../assets/hero/foto-claro.webp'

export default function HeroPhoto() {
    return (
        // La foto es estática: nunca se anima
        <figure className='absolute bottom-[27%] left-1/2 z-3 aspect-[895/1120] h-[min(62%,500px)] max-w-full -translate-x-1/2 [mask-image:linear-gradient(#000_55%,transparent_95%),linear-gradient(90deg,transparent,#000_15%,#000_85%,transparent)] [mask-composite:intersect] md:h-[min(60%,640px)] lg:bottom-0 lg:h-[min(88%,1300px,70vw)]'>
            {/* Camisa blanca en modo claro, negra en modo oscuro */}
            <img src={photoLight} width="895" height="1120" alt='Alejandro Galeano' fetchPriority='high' className='size-full object-cover object-top [filter:var(--photo-filter)] dark:hidden' />
            <img src={photoDark} width="895" height="1120" alt='Alejandro Galeano' fetchPriority='high' className='hidden size-full object-cover object-top [filter:var(--photo-filter)] dark:block' />
        </figure>
    )
}