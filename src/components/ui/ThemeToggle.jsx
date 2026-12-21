import { Moon, Sun } from 'lucide-react'
import { useTheme } from '../../context/ThemeContext.jsx'
import IconButton from './IconButton.jsx'

export default function ThemeToggle({ variant = 'switch' }) {
    // El tema viene del contexto: el botón no necesita props de estado
    const { theme, toggleTheme } = useTheme()
    const isDark = theme === 'dark'
    const label = isDark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'

    // Celular y tableta: botón cuadrado con el ícono que gira al pasar el ratón
    if (variant === 'icon') {
        return (
            <IconButton label={label} onClick={toggleTheme}>
                {isDark ? (
                    <Sun size={18} strokeWidth={1.5} className='transition duration-500 ease-out group-hover:rotate-180 group-hover:scale-110' />
                ) : (
                    <Moon size={18} strokeWidth={1.5} className='transition duration-500 ease-out group-hover:-rotate-12 group-hover:scale-110' />
                )}
            </IconButton>
        )
    }

    // Escritorio: interruptor con un círculo que se desliza
    return (
        <button type='button' onClick={toggleTheme} aria-label={label} className='relative flex h-8 w-20 shrink-0 cursor-pointer rounded-full border border-zinc-300 bg-zinc-200 transition-colors duration-300 hover:bg-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:bg-zinc-800'>
            <span className={`absolute top-1 left-0 grid size-6 place-items-center rounded-full bg-white shadow transition-transform duration-300 ${isDark ? 'translate-x-12' : 'translate-x-2'}`}>
                {isDark ? <Moon className="size-3 text-blue-400" /> : <Sun className="size-3 text-amber-500" />}
            </span>
        </button>
    )
}