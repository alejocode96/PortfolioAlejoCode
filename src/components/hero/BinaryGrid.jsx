// Se calcula UNA vez al cargar el archivo, no en cada render
const BITS = Array.from({ length: 9000 }, () => (Math.random() < 0.5 ? '0 ' : '1 ')).join('')

export default function BinaryGrid() {
    return (
        <div aria-hidden="true">
            {BITS}
        </div>
    )
}