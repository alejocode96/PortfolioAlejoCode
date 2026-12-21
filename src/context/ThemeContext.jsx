import { createContext, useContext, useState } from 'react'

const ThemeContext = createContext()

// Envuelve la app: todo lo que está adentro puede leer y cambiar el tema
export function ThemeProvider({ children }) {
    // El script de index.html ya puso (o no) la clase .dark: partimos de ahí
    const [theme, setTheme] = useState(() =>
        document.documentElement.classList.contains('dark') ? 'dark' : 'light',
    )

    function toggleTheme() {
        const next = theme === 'dark' ? 'light' : 'dark'
        document.documentElement.classList.toggle('dark', next === 'dark')
        localStorage.setItem('theme', next)
        setTheme(next)
    }

    return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>
}

// El hook vive junto a su Provider a propósito; solo afecta al fast refresh de este archivo
// eslint-disable-next-line react/only-export-components
export function useTheme() {
    return useContext(ThemeContext)
}