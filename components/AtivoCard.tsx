'use client'

import { useState } from 'react'
import { AtivoId, ativos, fmt } from '@/lib/journeyData'
import { useJourney } from '@/components/JourneyContext'
import { playChime } from '@/lib/sound'

export default function AtivoCard({ id }: { id: AtivoId }) {
    const ativo = ativos[id]
    const { toggle, isSelected } = useJourney()
    const [open, setOpen] = useState(false)
    const selected = isSelected(id)

    return (
        <div
            style={{
                border: `1px solid ${selected ? 'var(--color-navy)' : 'var(--color-cream-border)'}`,
                backgroundColor: selected ? 'var(--color-cream-dark)' : 'var(--color-white)',
                padding: '2.25rem 2.5rem',
                transition: 'all 0.2s ease',
            }}
        >
            <span
                style={{
                    fontSize: '0.68rem',
                    fontWeight: 600,
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    color: 'var(--color-gold)',
                }}
            >
                Ativo
            </span>

            <h3
                className="display"
                style={{ fontSize: '1.6rem', color: 'var(--color-ink)', margin: '0.5rem 0 1rem' }}
            >
                {ativo.nome}
            </h3>

            <p
                className="display"
                style={{
                    fontStyle: 'italic',
                    fontSize: '1.2rem',
                    color: 'var(--color-navy)',
                    lineHeight: 1.6,
                    marginBottom: '0.75rem',
                }}
            >
                "{ativo.transformacao}"
            </p>

            <p style={{ fontSize: '0.88rem', color: 'var(--color-ink-muted)', marginBottom: '1.75rem' }}>
                {ativo.frase}
            </p>

            <div
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: '1rem',
                    paddingTop: '1.5rem',
                    borderTop: '1px solid var(--color-cream-border)',
                }}
            >
                <div>
                    <div
                        style={{
                            fontFamily: 'var(--font-display)',
                            fontSize: '1.4rem',
                            fontWeight: 700,
                            color: 'var(--color-ink)',
                        }}
                    >
                        A partir de R$ {fmt(ativo.precoDesde)}
                    </div>
                    <button
                        onClick={() => setOpen(!open)}
                        style={{
                            background: 'none',
                            border: 'none',
                            padding: 0,
                            marginTop: '0.3rem',
                            fontSize: '0.75rem',
                            fontWeight: 600,
                            letterSpacing: '0.04em',
                            textTransform: 'uppercase',
                            color: 'var(--color-gold)',
                            cursor: 'pointer',
                        }}
                    >
                        {open ? 'Ocultar entregáveis' : 'Ver entregáveis'} {open ? '↑' : '→'}
                    </button>
                </div>

                <button
                    onClick={() => {
                        playChime(selected ? 'remove' : 'add')
                        toggle(id)
                    }}
                    className={selected ? 'btn-ghost' : 'btn-dark'}
                    style={{ cursor: 'pointer' }}
                >
                    {selected ? 'Remover da minha jornada' : 'Adicionar à minha jornada'}
                </button>
            </div>

            <div
                style={{
                    maxHeight: open ? '30rem' : 0,
                    overflow: 'hidden',
                    transition: 'max-height 0.3s ease',
                }}
            >
                <div
                    style={{
                        marginTop: '1.5rem',
                        paddingTop: '1.5rem',
                        borderTop: '1px solid var(--color-cream-border)',
                        display: 'grid',
                        gap: '0.65rem',
                    }}
                >
                    {ativo.entregaveis.map((item) => (
                        <div key={item} style={{ display: 'flex', gap: '0.6rem', fontSize: '0.88rem', color: 'var(--color-ink-muted)' }}>
                            <span style={{ color: 'var(--color-gold)' }}>✓</span>
                            <span>{item}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
