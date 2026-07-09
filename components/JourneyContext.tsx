'use client'

import { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import { AtivoId } from '@/lib/journeyData'

interface JourneyContextValue {
    selecionados: AtivoId[]
    toggle: (id: AtivoId) => void
    isSelected: (id: AtivoId) => boolean
}

const JourneyContext = createContext<JourneyContextValue | null>(null)

const STORAGE_KEY = 'orlando-jornada-selecao'

export function JourneyProvider({ children }: { children: ReactNode }) {
    const [selecionados, setSelecionados] = useState<AtivoId[]>([])
    const [hydrated, setHydrated] = useState(false)

    // Carrega seleção salva ao montar (persistência entre navegações e recarregamentos)
    useEffect(() => {
        try {
            const raw = window.localStorage.getItem(STORAGE_KEY)
            if (raw) setSelecionados(JSON.parse(raw))
        } catch {
            // localStorage indisponível — segue com estado vazio
        }
        setHydrated(true)
    }, [])

    useEffect(() => {
        if (!hydrated) return
        try {
            window.localStorage.setItem(STORAGE_KEY, JSON.stringify(selecionados))
        } catch {
            // ignora falha de escrita
        }
    }, [selecionados, hydrated])

    function toggle(id: AtivoId) {
        setSelecionados((prev) =>
            prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
        )
    }

    function isSelected(id: AtivoId) {
        return selecionados.includes(id)
    }

    return (
        <JourneyContext.Provider value={{ selecionados, toggle, isSelected }}>
            {children}
        </JourneyContext.Provider>
    )
}

export function useJourney() {
    const ctx = useContext(JourneyContext)
    if (!ctx) throw new Error('useJourney precisa estar dentro de <JourneyProvider>')
    return ctx
}
