'use client'

import { useState } from 'react'

const videos = [
    { title: 'Pollyana Cherem', role: 'Especialista · Autora publicada', videoId: 'MO18mhWxj-o' },
    { title: 'Joaquim Fagundes', role: 'Facilitador SEBRAE Empretec', videoId: 'CjbXm7vgVPI' },
    { title: 'Adriano Melo', role: 'Empreendedor · Cliente', videoId: 'SDyY9HQBS6Q' },
]

function VideoCard({
    title,
    role,
    videoId,
}: {
    title: string
    role: string
    videoId: string
}) {
    const [isPlaying, setIsPlaying] = useState(false)

    const thumbnail = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`
    const embedUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1`

    return (
        <div style={{ backgroundColor: 'var(--color-white)', border: '1px solid var(--color-cream-border)' }}>
            <div
                style={{
                    aspectRatio: '16/9',
                    backgroundColor: 'var(--color-navy)',
                    overflow: 'hidden',
                    position: 'relative',
                }}
            >
                {!isPlaying ? (
                    <button
                        type="button"
                        onClick={() => setIsPlaying(true)}
                        aria-label={`Reproduzir depoimento de ${title}`}
                        style={{
                            position: 'relative',
                            width: '100%',
                            height: '100%',
                            padding: 0,
                            border: 'none',
                            cursor: 'pointer',
                            background: 'none',
                        }}
                    >
                        <img
                            src={thumbnail}
                            alt={title}
                            style={{
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover',
                                display: 'block',
                            }}
                        />

                        <div
                            style={{
                                position: 'absolute',
                                inset: 0,
                                background:
                                    'linear-gradient(to top, rgba(0,0,0,0.35), rgba(0,0,0,0.05))',
                            }}
                        />

                        <div
                            style={{
                                position: 'absolute',
                                inset: 0,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                            }}
                        >
                            <div
                                style={{
                                    width: '62px',
                                    height: '62px',
                                    borderRadius: '999px',
                                    backgroundColor: 'rgba(255,255,255,0.94)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    boxShadow: '0 8px 24px rgba(0,0,0,0.25)',
                                }}
                            >
                                <div
                                    style={{
                                        width: 0,
                                        height: 0,
                                        borderTop: '9px solid transparent',
                                        borderBottom: '9px solid transparent',
                                        borderLeft: '14px solid var(--color-navy)',
                                        marginLeft: '4px',
                                    }}
                                />
                            </div>
                        </div>
                    </button>
                ) : (
                    <iframe
                        width="100%"
                        height="100%"
                        src={embedUrl}
                        title={title}
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                    />
                )}
            </div>
            <div style={{ padding: '1.1rem 1.25rem' }}>
                <p style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 600, color: 'var(--color-ink)', margin: 0 }}>
                    {title}
                </p>
                <p style={{ fontSize: '0.78rem', color: 'var(--color-ink-muted)', margin: '0.2rem 0 0' }}>
                    {role}
                </p>
            </div>
        </div>
    )
}

export default function TestimonialsVideo() {
    return (
        <section
            id="depoimentos"
            style={{
                backgroundColor: 'var(--color-cream)',
                borderTop: '1px solid var(--color-cream-border)',
            }}
            className="section-pad"
        >
            <div className="wrap">
                <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                    <div
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '1rem',
                            marginBottom: '1rem',
                        }}
                    >
                        <span className="gold-bar" />
                        <span className="eyebrow" style={{ color: 'var(--color-gold)' }}>
                            Depoimentos
                        </span>
                        <span className="gold-bar" />
                    </div>

                    <h2
                        className="display"
                        style={{
                            fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)',
                            color: 'var(--color-ink)',
                        }}
                    >
                        Quem já percorreu essa jornada
                    </h2>
                </div>

                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                        gap: '1.5rem',
                    }}
                >
                    {videos.map((video) => (
                        <VideoCard
                            key={video.videoId}
                            title={video.title}
                            role={video.role}
                            videoId={video.videoId}
                        />
                    ))}
                </div>
            </div>
        </section>
    )
}
