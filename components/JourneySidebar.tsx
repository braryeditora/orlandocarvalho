'use client'

import { useState } from 'react'
import { ativos, fmt } from '@/lib/journeyData'
import { useJourney } from '@/components/JourneyContext'
import { playChime } from '@/lib/sound'

export default function JourneySidebar() {
    const { selecionados, toggle } = useJourney()
    const [open, setOpen] = useState(false)

    const itens = selecionados.map((id) => ativos[id])
    const total = itens.reduce((soma, item) => soma + item.precoDesde, 0)

    function mensagemWhatsApp() {
        let msg = 'Olá Orlando, estou montando minha jornada no site e selecionei:\n\n'
        itens.forEach((item) => {
            msg += `✓ ${item.nome} — a partir de R$ ${fmt(item.precoDesde)}\n`
        })
        msg += `\nInvestimento total estimado: a partir de R$ ${fmt(total)}\n\nQuero entender os próximos passos.`
        return encodeURIComponent(msg)
    }

    if (selecionados.length === 0) return null

    return (
        <div
            style={{
                position: 'fixed',
                bottom: '92px',
                right: '24px',
                zIndex: 140,
                fontFamily: 'var(--font-body)',
            }}
        >
            {open && (
                <div
                    style={{
                        width: 'min(320px, calc(100vw - 3rem))',
                        backgroundColor: 'var(--color-cream)',
                        border: '1px solid var(--color-cream-border)',
                        boxShadow: '0 20px 50px -15px rgba(13,31,45,0.35)',
                        padding: '1.75rem',
                        marginBottom: '0.75rem',
                    }}
                >
                    <div
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            marginBottom: '1.1rem',
                        }}
                    >
                        <div
                            style={{
                                fontFamily: 'var(--font-display)',
                                fontSize: '1.15rem',
                                fontWeight: 700,
                                color: 'var(--color-ink)',
                            }}
                        >
                            Sua jornada
                        </div>
                        <button
                            onClick={() => setOpen(false)}
                            aria-label="Minimizar"
                            style={{
                                background: 'none',
                                border: '1px solid var(--color-cream-border)',
                                width: '28px',
                                height: '28px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                cursor: 'pointer',
                                flexShrink: 0,
                            }}
                        >
                            <span style={{ width: '12px', height: '1.5px', backgroundColor: 'var(--color-ink-muted)', display: 'block' }} />
                        </button>
                    </div>

                    <div style={{ display: 'grid', gap: '0.9rem', marginBottom: '1.25rem' }}>
                        {itens.map((item) => (
                            <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.75rem' }}>
                                <div>
                                    <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--color-ink)' }}>
                                        ✓ {item.nome}
                                    </div>
                                    <div style={{ fontSize: '0.75rem', color: 'var(--color-ink-muted)', marginTop: '0.15rem' }}>
                                        → {item.frase}
                                    </div>
                                </div>
                                <button
                                    onClick={() => {
                                        playChime('remove')
                                        toggle(item.id)
                                    }}
                                    aria-label={`Remover ${item.nome}`}
                                    style={{
                                        background: 'none',
                                        border: 'none',
                                        color: 'var(--color-ink-muted)',
                                        cursor: 'pointer',
                                        fontSize: '0.9rem',
                                        lineHeight: 1,
                                        flexShrink: 0,
                                    }}
                                >
                                    ✕
                                </button>
                            </div>
                        ))}
                    </div>

                    <div
                        style={{
                            paddingTop: '1rem',
                            borderTop: '1px solid var(--color-cream-border)',
                            marginBottom: '1.25rem',
                        }}
                    >
                        <div style={{ fontSize: '0.72rem', color: 'var(--color-ink-muted)', marginBottom: '0.2rem' }}>
                            Investimento total
                        </div>
                        <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 700, color: 'var(--color-ink)' }}>
                            A partir de R$ {fmt(total)}
                        </div>
                    </div>

                    <a
                        href={`https://wa.me/5521983461734?text=${mensagemWhatsApp()}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-dark"
                        style={{ width: '100%', justifyContent: 'center', display: 'flex' }}
                    >
                        Conversar pelo WhatsApp
                    </a>
                </div>
            )}

            <button
                onClick={() => setOpen(!open)}
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.6rem',
                    backgroundColor: 'var(--color-navy)',
                    color: 'var(--color-white)',
                    border: 'none',
                    padding: '0.75rem 1.25rem',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    letterSpacing: '0.03em',
                    cursor: 'pointer',
                    boxShadow: '0 10px 24px -8px rgba(13,31,45,0.4)',
                    marginLeft: 'auto',
                }}
            >
                Sua jornada
                <span
                    style={{
                        backgroundColor: 'var(--color-gold)',
                        borderRadius: '9999px',
                        width: '20px',
                        height: '20px',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '0.72rem',
                    }}
                >
                    {selecionados.length}
                </span>
            </button>
        </div>
    )
}
