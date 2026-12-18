import { CodeXml, ContactRound, GraduationCap, LayersPlus, Newspaper } from "lucide-react";

// Menú de la home: cada href "#.." debe coincidir con el id de una sección
export const navigationHomeItems = [
    {name: 'Sobre Mi', href: '#aboutSection', icon: ContactRound},
    {name: 'Soluciones', href: '#mySoluctionSection', icon: CodeXml},
    {name: 'Formaciones', href: '#formationSection', icon: GraduationCap},
    {name: 'Novedades', href: '#articlesSection', icon: LayersPlus },
    {name: 'Contacto', href: '#contactSection', icon: Newspaper}
]
