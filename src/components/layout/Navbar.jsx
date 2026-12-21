import { useEffect, useRef, useState } from 'react'
import { Logs } from 'lucide-react'
import logo from '../../assets/logo.png'
import { navigationHomeItems } from '../../data/navigation.js'
import IconButton from '../ui/IconButton.jsx'
import ThemeToggle from '../ui/ThemeToggle.jsx'

// items: opciones del menú { name, href, icon }. Otras páginas podrán pasar su propia lista
export default function Navbar({ items = navigationHomeItems }) {
    const [menuOpen, setMenuOpen] = useState(false)
    const menuRef = useRef(null)

    // Cierra el menú si se hace clic fuera de él
    useEffect(() => {
        function handleClickOutside(event) {
            if (menuRef.current && !menuRef.current.contains(event.target)) setMenuOpen(false)
        }
        document.addEventListener('mousedown', handleClickOutside)
        // Limpieza: quita el listener si el Navbar desaparece
        return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [])

    return (
        <nav className="absolute inset-x-0 top-0 z-20 flex justify-center px-4 py-2.5 sm:px-6 motion-safe:hero-out:animate-drop-out">
            <div className="flex w-[98%] items-center justify-between pt-1">
                <a href="#" className="motion-safe:animate-drop motion-safe:[animation-delay:.2s]">
                    <img src={logo} alt="Inicio · Alejandro Galeano" className="h-7 w-auto object-contain [mask-image:linear-gradient(to_bottom,#000_90%,transparent_95%)]" />
                </a>

                {/* Tableta y escritorio: píldora con los enlaces */}
                <div className="hidden md:block motion-safe:animate-drop motion-safe:[animation-delay:.3s]">
                    <ul className="flex items-center gap-6 rounded-3xl border border-zinc-900/10 bg-white/40 px-6 py-2 shadow-[inset_0_1px_0_rgb(255_255_255/.7),0_8px_24px_-12px_rgb(0_0_0/.2)] backdrop-blur-[2px] lg:gap-10 lg:px-10 dark:border-white/10 dark:bg-white/[.04] dark:shadow-[inset_0_1px_0_rgb(255_255_255/.08),0_8px_24px_-12px_rgb(0_0_0/.6)]">
                        {items.map((item) => (
                            <li key={item.href}>
                                <a href={item.href} className="text-sm font-medium text-gray-400 transition-colors duration-200 hover:text-zinc-700 dark:text-zinc-600 dark:hover:text-zinc-400" >
                                    {item.name}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Escritorio: interruptor de tema */}
                <div className="hidden lg:block motion-safe:animate-drop motion-safe:[animation-delay:.4s]">
                    <ThemeToggle />
                </div>

                {/* Celular y tableta: botón de tema + menú */}
                <div className="flex items-center gap-2 lg:hidden motion-safe:animate-drop motion-safe:[animation-delay:.4s]">
                    <ThemeToggle variant="icon" />
                    <div ref={menuRef} className="relative">
                        <IconButton label={menuOpen ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
                            <Logs size={18} strokeWidth={1.5} className={`transition-transform duration-300 ${menuOpen ? '' : 'group-hover:-rotate-3'}`} />
                        </IconButton>

                        {/* Cerrado: invisible, y inert evita llegar a él con Tab o con un lector de pantalla */}
                        <ul inert={!menuOpen} className={`absolute top-full right-0 z-50 mt-2 w-44 origin-top-right rounded-lg border border-zinc-200 bg-zinc-100 py-1 shadow-lg transition duration-200 ease-out sm:w-48 dark:border-zinc-800 dark:bg-zinc-900 ${menuOpen ? 'translate-y-0 scale-100 opacity-100' : 'pointer-events-none -translate-y-2 scale-95 opacity-0'}`} >
                            {items.map((item) => (
                                <li key={item.href}>
                                    <a href={item.href} onClick={() => setMenuOpen(false)} className="flex items-center gap-2 px-3 py-2 text-sm text-zinc-500 transition-colors duration-200 hover:bg-zinc-200 hover:text-zinc-600 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-white">
                                        <item.icon size={14} />
                                        {item.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </nav>
    )
}