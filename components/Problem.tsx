const items = [
    {
        n: '01',
        title: 'Conhecimento acumulado, em lugar nenhum',
        body: 'Anos de experiência, aulas, palestras, PDFs, cadernos, lives gravadas. O material existe — só nunca virou algo que alguém possa ler.',
    },
    {
        n: '02',
        title: 'Ideias demais, tempo de menos',
        body: 'Reuniões, decisões, excesso de informação. Toda vez que você tenta organizar, aparece algo mais urgente — e o livro fica para amanhã.',
    },
    {
        n: '03',
        title: 'Sem arquitetura, o esforço se perde',
        body: 'Existem anotações, gravações, rascunhos. Mas sem estrutura, processo e alguém conduzindo, nada disso vira um ativo de verdade.',
    },
]

export default function Problem() {
    return (
        <section
            style={{ backgroundColor: 'var(--color-navy)', color: 'var(--color-white)' }}
            className="section-pad"
        >
            <div className="wrap">
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                    <span className="gold-bar" />
                    <span className="eyebrow" style={{ color: 'var(--color-gold)' }}>
                        A verdade é simples
                    </span>
                </div>

                <h2
                    className="display"
                    style={{
                        fontSize: 'clamp(2rem, 4vw, 3rem)',
                        maxWidth: '34rem',
                        marginBottom: '4rem',
                        color: 'var(--color-white)',
                    }}
                >
                    Décadas de experiência.{' '}
                    <span style={{ color: 'var(--color-gold)' }}>Guardadas em lugar nenhum.</span>
                </h2>

                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                        gap: '2rem',
                    }}
                >
                    {items.map((item) => (
                        <div
                            key={item.n}
                            style={{
                                borderTop: '1px solid rgba(197,160,40,0.3)',
                                paddingTop: '1.5rem',
                            }}
                        >
                            <span
                                className="display"
                                style={{ fontSize: '3rem', color: 'rgba(197,160,40,0.25)', display: 'block', marginBottom: '1rem' }}
                            >
                                {item.n}
                            </span>
                            <h3
                                style={{
                                    fontFamily: 'var(--font-display)',
                                    fontSize: '1.25rem',
                                    fontWeight: 600,
                                    color: 'var(--color-white)',
                                    marginBottom: '0.75rem',
                                }}
                            >
                                {item.title}
                            </h3>
                            <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.6)', lineHeight: 1.7 }}>
                                {item.body}
                            </p>
                        </div>
                    ))}
                </div>

                <div
                    style={{
                        marginTop: '4rem',
                        padding: '2rem',
                        borderLeft: '3px solid var(--color-gold)',
                        backgroundColor: 'rgba(255,255,255,0.04)',
                    }}
                >
                    <p style={{ fontSize: '1.0625rem', color: 'rgba(255,255,255,0.85)', lineHeight: 1.7, margin: 0, fontStyle: 'italic', fontFamily: 'var(--font-display)' }}>
                        O problema é não possuir uma arquitetura para transformar tudo isso em um ativo.
                    </p>
                </div>
            </div>
        </section>
    )
}
