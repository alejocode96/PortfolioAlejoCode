import { useEffect, useRef, useState } from "react";

// Vigila el Hero: out = se ve menos de la mitad; round = cuántas veces ha vuelto a verse
export default function useHeroScroll(){
    const ref = useRef(null)
    const outRef = useRef(false)
    const [out, setOut] = useState(false)
    const [round, setRound] = useState(0)

    useEffect(() =>{
        const observer = new IntersectionObserver(
            ([entry]) =>{
                const isOut = entry.intersectionRatio<0.5
                if (isOut === outRef.current) return // no cambió nada
                outRef.current = isOut
                setOut(isOut)
                if (!isOut) setRound((r) => r + 1) // volvió: se repite la entrada
            },
            {threshold: 0.5},
        )
        observer.observe(ref.current)
        // Limpieza: deja de vigilar si el Hero desaparece
        return()=> observer.disconnect()
    }, [])

    return {ref, out, round}
}