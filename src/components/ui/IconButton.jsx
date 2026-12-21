// Botón cuadrado con un ícono (tema y menú en celular y tableta), con el estilo del sitio actual
export default function IconButton({ label, children, ...props }) {
    return (
        <span className="group flex shrink-0 items-center rounded-xl bg-white/40 p-1 shadow-sm ring-1 ring-zinc-900/10 backdrop-blur-[2px] transition duration-300 ease-out hover:bg-white/70 hover:shadow-md active:scale-95 dark:bg-white/[.04] dark:ring-white/10 dark:hover:bg-white/10 dark:hover:ring-white/20">
            <button type="button" aria-label={label} className="cursor-pointer rounded-lg p-1.5 text-zinc-400 transition-colors duration-300 group-hover:text-zinc-700 dark:group-hover:text-zinc-200" {...props}>
                {children}
            </button>
        </span>
    )
}