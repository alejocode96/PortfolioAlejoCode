import { Moon, Sun } from 'lucide-react'
import IconButton from './IconButton.jsx'

export default function ThemeToggle({ variant = 'switch' }) {
    //Celular y tableta: botón cuadrado con el icono que gira al pasar el ratón
    if (variant === 'icon') {
        return (
            <IconButton label="Cambiar tema">
                <Moon size={18} strokeWidth={1.5} className='transition duration-500 ease-out group-hover:-rotate-12 group-hover:scale-110' />
            </IconButton>
        )
    }

    // Escritorio: interruptor con un circulo que se desliza
    return (
        <button type='button' aria-label='Cambiar tema' className='relative flex h-8 w-20 shrink-0 cursor-pointer rounded-full border border-zinc-300 bg-zinc-200 transition-colors duration-300 hover:bg-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:bg-zinc-800'>
            <span className='absolute top-1 left-0 grid size-6 translate-x-2 place-items-center rounded-full bg-white shadow'>
                <Sun className='size-3 text-amber-500' />
            </span>
        </button>
    )
}