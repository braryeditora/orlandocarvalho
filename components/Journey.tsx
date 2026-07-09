const steps = [
    {
        n: 'I',
        title: 'Mentoria',
        headline: 'Clareza sobre o que você sabe e sobre o que realmente importa comunicar.',
        body: 'Antes de escrever qualquer livro, é preciso descobrir qual conhecimento realmente merece ser transformado em patrimônio intelectual.',
        cta: 'Começar pela clareza',
        href: '/mentoria',
    },
    {
        n: 'II',
        title: 'Ghostwriting',
        headline: 'Seu conhecimento organizado e escrito com sua voz, do zero ao manuscrito.',
        body: 'Extraímos seu conhecimento, estruturamos sua narrativa e construímos um livro preservando sua voz e sua experiência.',
        cta: 'Quero escrever meu livro',
        href: '/ghostwriting',
    },
    {
        n: 'III',
        title: 'Publicação',
        headline: 'O manuscrito se torna uma obra legitimada, preparada e pronta para chegar ao leitor.',
        body: 'Coordenamos toda a preparação editorial para que seu livro exista profissionalmente e esteja pronto para ser publicado.',
        cta: 'Quero publicar corretamente',
        href: '/publicacao',
    },
]

export default function Journey() {
    return (
        <section
            id="jornada"
            style={{
                backgroundColor: 'var(--color-cream)',
                backgroundImage:
                    'radial-gradient(ellipse 60% 45% at 50% 15%, rgba(197,160,40,0.07), transparent 65%)',
            }}
            className="section-pad"
        >
            <div className="wrap">
                <div style={{ textAlign: 'center', marginBottom: '4.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', marginBottom: '1rem' }}>
                        <span className="gold-bar" />
                        <span className="eyebrow" style={{ color: 'var(--color-gold)' }}>A jornada completa</span>
                        <span className="gold-bar" />
                    </div>
                    <h2
                        className="display"
                        style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: 'var(--color-ink)', maxWidth: '32rem', margin: '0 auto' }}
                    >
                        Do especialista ao autor publicado.
                    </h2>
                </div>

                {/* Timeline — linha em degradê navy posicionada atrás dos círculos */}
                <div style={{ position: 'relative', maxWidth: '54rem', margin: '0 auto' }}>
                    <div
                        aria-hidden
                        className="journey-line"
                        style={{
                            position: 'absolute',
                            left: '1.375rem',
                            right: '1.375rem',
                            top: '1.375rem',
                            height: '1px',
                            background:
                                'linear-gradient(to right, transparent, var(--color-navy) 12%, var(--color-navy) 88%, transparent)',
                            zIndex: 0,
                        }}
                    />
                    <div className="journey-row" style={{ position: 'relative', zIndex: 1, display: 'flex', justifyContent: 'space-between', gap: '2rem' }}>
                        {steps.map((step) => (
                            <div
                                key={step.n}
                                style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    textAlign: 'center',
                                    width: '13.5rem',
                                }}
                            >
                                <div
                                    style={{
                                        width: '2.85rem',
                                        height: '2.85rem',
                                        borderRadius: '9999px',
                                        backgroundColor: 'var(--color-cream)',
                                        color: 'var(--color-navy)',
                                        border: '1px solid var(--color-navy)',
                                        boxShadow: '0 6px 16px -4px rgba(13,31,45,0.18)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontFamily: 'var(--font-display)',
                                        fontSize: '1.15rem',
                                        fontWeight: 600,
                                        letterSpacing: '0.02em',
                                        flexShrink: 0,
                                    }}
                                >
                                    {step.n}
                                </div>
                                <span
                                    style={{
                                        fontSize: '0.7rem',
                                        fontWeight: 600,
                                        letterSpacing: '0.14em',
                                        textTransform: 'uppercase',
                                        color: 'var(--color-gold)',
                                        marginTop: '1.1rem',
                                    }}
                                >
                                    {step.title}
                                </span>
                                <h3
                                    className="display"
                                    style={{
                                        fontSize: '1.15rem',
                                        fontWeight: 600,
                                        color: 'var(--color-ink)',
                                        marginTop: '0.6rem',
                                        marginBottom: '0.6rem',
                                        lineHeight: 1.3,
                                    }}
                                >
                                    {step.headline}
                                </h3>
                                <p style={{ fontSize: '0.8rem', color: 'var(--color-ink-muted)', lineHeight: 1.55, marginBottom: '0.9rem' }}>
                                    {step.body}
                                </p>
                                <a
                                    href={step.href}
                                    style={{
                                        fontSize: '0.72rem',
                                        fontWeight: 600,
                                        letterSpacing: '0.04em',
                                        textTransform: 'uppercase',
                                        color: 'var(--color-gold)',
                                        textDecoration: 'none',
                                        borderBottom: '1px solid var(--color-gold)',
                                        paddingBottom: '2px',
                                    }}
                                >
                                    {step.cta} →
                                </a>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Selo discreto — o livro é o primeiro ativo, sem abrir novas páginas */}
                <div
                    style={{
                        textAlign: 'center',
                        marginTop: '4rem',
                        paddingTop: '2rem',
                        borderTop: '1px solid var(--color-cream-border)',
                        maxWidth: '40rem',
                        marginInline: 'auto',
                    }}
                >
                    <p
                        className="display"
                        style={{
                            fontStyle: 'italic',
                            fontSize: '1.1rem',
                            color: 'var(--color-navy)',
                            lineHeight: 1.6,
                        }}
                    >
                        O livro é apenas o primeiro ativo de uma jornada maior. Depois que ele nasce,
                        chega ao leitor pela{' '}
                        <a
                            href="https://www.braryeditora.com/braryon"
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{ color: 'var(--color-gold)', textDecoration: 'underline' }}
                        >
                            Brary On
                        </a>
                        , nossa livraria online.
                    </p>
                </div>
            </div>

            <style>{`
        @media (max-width: 720px) {
          .journey-row { flex-direction: column; align-items: center; gap: 3rem !important; }
          .journey-line { display: none; }
        }
      `}</style>
        </section>
    )
}
