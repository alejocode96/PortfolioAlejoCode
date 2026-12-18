// Se calcula UNA vez al cargar el archivo, no en cada render
const BITS = Array.from({ length: 9000 }, () => (Math.random() < 0.5 ? '0 ' : '1 ')).join('')

export default function BinaryGrid() {
    return (
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 -right-4 overflow-hidden font-mono text-sm/[15.75px] tracking-[1px] break-all text-bits [mask-image:linear-gradient(to_bottom,transparent,#000_16%,#000_50%,transparent_90%)]">
            {BITS}
        </div>
    )
}