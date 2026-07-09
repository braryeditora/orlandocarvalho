import Image from 'next/image'

export default function Authority() {
    return (
        <section
            id="quem-conduz"
            style={{
                backgroundColor: 'var(--color-cream-dark)',
                borderTop: '1px solid var(--color-cream-border)',
            }}
            className="section-pad"
        >
            <div
                className="wrap"
                style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                    gap: '3rem',
                    alignItems: 'center',
                }}
            >
                <div
                    style={{
                        aspectRatio: '1 / 1',
                        overflow: 'hidden',
                        backgroundColor: 'var(--color-navy)',
                        position: 'relative',
                    }}
                >
                    <Image
                        src="/images/orlandocarvalho.jpg"
                        alt="Orlando Carvalho"
                        fill
                        style={{
                            objectFit: 'cover',
                        }}
                        sizes="(max-width: 768px) 100vw, 50vw"
                        priority
                    />
                </div>

                <div>
                    <div
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '1rem',
                            marginBottom: '1rem',
                        }}
                    >
                        <span className="gold-bar" />
                        <span className="eyebrow" style={{ color: 'var(--color-gold)' }}>
                            Quem conduz
                        </span>
                    </div>

                    <h2
                        className="display"
                        style={{
                            fontSize: 'clamp(2rem, 4.5vw, 3.25rem)',
                            lineHeight: 1.15,
                            color: 'var(--color-ink)',
                            marginBottom: '1.75rem',
                        }}
                    >
                        Eu não escrevo apenas textos. Eu organizo conhecimento para que ele vire
                        autoridade.
                    </h2>

                    <blockquote
                        style={{
                            borderLeft: '3px solid var(--color-gold)',
                            paddingLeft: '1.25rem',
                            fontStyle: 'italic',
                            color: 'var(--color-navy)',
                            fontSize: '1.2rem',
                            lineHeight: 1.7,
                            margin: '0 0 2rem',
                            fontFamily: 'var(--font-display)',
                        }}
                    >
                        "Organizo conhecimento para que ele continue gerando valor por décadas."
                    </blockquote>

                    <div
                        style={{
                            display: 'grid',
                            gap: '1rem',
                        }}
                    >
                        {[
                            'Fundador da Brary Editora',
                            'Indicado pelo SEBRAE como conteudista referência em 2013',
                            'Primeiro projeto concluído ainda morando na Romênia',
                            'Já conduziu mais de 140 especialistas, mentores e empresários',
                        ].map((item) => (
                            <div
                                key={item}
                                style={{
                                    display: 'flex',
                                    alignItems: 'flex-start',
                                    gap: '0.75rem',
                                    color: 'var(--color-ink-muted)',
                                    lineHeight: 1.7,
                                }}
                            >
                                <span style={{ color: 'var(--color-gold)' }}>✦</span>
                                <span>{item}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
