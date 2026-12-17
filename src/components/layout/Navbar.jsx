import logo from '../../assets/logo.png'
import { navigationHomeItems } from '../../data/navigation'

// items: opcionales del menú {name, href, icon} Otras páginas podrán pasar su propia lista
export default function Navbar({ items = navigationHomeItems }) {
    return (
        <nav>
            <div>
                <a href='#'>
                    <img src={logo} alt="Inicio · Alejandro Galeano" className="h-[42px] w-auto" />
                </a>

                <ul>
                    {items.map((item) => (
                        <li key={item.href}>
                            <a href={item.href}>{item.name}</a>
                        </li>
                    ))}
                </ul>
            </div>
        </nav>
    )
}