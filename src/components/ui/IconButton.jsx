// Boton cuadrado con un icono (tema y menú en celular y tableta), con el estilo del sitio actual
export default function IconButton({ label, children, ...props }) {
    return (
        <span className="group flex shrink-0 items-center rounded-xl bg-zinc-100 p-1 shadow-sm ring-1 ring-zinc-200 transition duration-300 ease-out hover:shadow-md hover:ring-zinc-300 active:scale-95 dark:bg-zinc-900 dark:ring-zinc-800 dark:hover:bg-zinc-950 dark:hover:ring-zinc-700">
            <button type="button" aria-label={label} className="cursor-pointer rounded-lg p-1.5 text-zinc-400 transition-colors duration-300 group-hover:text-zinc-700 dark:group-hover:text-zinc-200" {...props}>
                {children}
            </button>
        </span>
    )
}