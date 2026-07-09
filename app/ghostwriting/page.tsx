import Nav from '@/components/Nav'
import FloatingWhatsApp from '@/components/FloatingWhatsApp'
import AtivoCard from '@/components/AtivoCard'
import JourneySidebar from '@/components/JourneySidebar'

const WA = 'https://wa.me/5521983461734?text=Ol%C3%A1%2C%20quero%20entender%20melhor%20o%20processo%20de%20Ghostwriting.'

const steps = [
    {
        n: '1',
        title: 'Extração',
        body: 'Oito encontros gravados no Google Meet. Você fala, eu escuto e conduzo — capturando histórias, metodologias e o raciocínio por trás do que você sabe.',
    },
    {
        n: '2',
        title: 'Dossiê',
        body: 'Analiso todos os materiais recebidos — documentos, anotações, referências — junto com a transcrição completa das gravações. Tudo organizado em um dossiê estruturado antes de escrever uma linha.',
    },
    {
        n: '3',
        title: 'Escrever',
        body: 'Com o dossiê pronto, escrevo o manuscrito. Sua voz, seu vocabulário, sua forma de pensar — porque o material já está todo ali, organizado.',
    },
    {
        n: '4',
        title: 'Editar',
        body: 'Reviso e lapido o texto: clareza, fluidez, coerência narrativa. Escrever e editar são etapas diferentes — cada uma exige uma cabeça diferente.',
    },
    {
        n: '5',
        title: 'Entregar',
        body: 'Manuscrito completo, revisado e pronto — para diagramação ou para seguir direto para a publicação.',
    },
]

export default function GhostwritingPage() {
    return (
        <main style={{ paddingTop: '88px' }}>
            <Nav />

            <section
                style={{
                    backgroundColor: 'var(--color-cream)',
                    paddingTop: '5rem',
                    paddingBottom: '3rem',
                    paddingInline: '1.5rem',
                    borderBottom: '1px solid var(--color-cream-border)',
                }}
            >
                <div className="wrap" style={{ maxWidth: '48rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                        <span className="gold-bar" />
                        <span className="eyebrow" style={{ color: 'var(--color-gold)' }}>Etapa 2 · Ghostwriting</span>
                    </div>
                    <h1
                        className="display"
                        style={{ fontSize: 'clamp(2.25rem, 5vw, 3.5rem)', color: 'var(--color-ink)', marginBottom: '1.5rem' }}
                    >
                        Como o seu livro é escrito, do zero ao manuscrito.
                    </h1>
                    <p style={{ fontSize: '1.05rem', color: 'var(--color-ink-muted)', lineHeight: 1.75, maxWidth: '38rem' }}>
                        Cinco etapas, nessa ordem, sempre. Nenhuma pode ser pulada — é isso que garante que o
                        manuscrito final soe como você, e não como um resumo apressado do que você disse uma vez.
                    </p>
                </div>
            </section>

            <section style={{ backgroundColor: 'var(--color-white)' }} className="section-pad">
                <div className="wrap" style={{ maxWidth: '44rem' }}>
                    <div style={{ position: 'relative' }}>
                        {/* Linha que liga todos os círculos */}
                        <div
                            aria-hidden
                            style={{
                                position: 'absolute',
                                left: '1.4375rem',
                                top: '1.5rem',
                                bottom: '1.5rem',
                                width: '2px',
                                backgroundColor: 'var(--color-gold)',
                                zIndex: 0,
                            }}
                        />

                        {steps.map((step, i) => (
                            <div
                                key={step.n}
                                style={{
                                    position: 'relative',
                                    zIndex: 1,
                                    display: 'grid',
                                    gridTemplateColumns: '3rem 1fr',
                                    gap: '1.5rem',
                                    paddingBottom: i < steps.length - 1 ? '2.75rem' : 0,
                                }}
                            >
                                <div
                                    style={{
                                        width: '3rem',
                                        height: '3rem',
                                        borderRadius: '9999px',
                                        backgroundColor: 'var(--color-navy)',
                                        color: 'var(--color-white)',
                                        border: '2px solid var(--color-gold)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontFamily: 'var(--font-display)',
                                        fontWeight: 700,
                                        fontSize: '1.25rem',
                                        flexShrink: 0,
                                    }}
                                >
                                    {step.n}
                                </div>
                                <div style={{ paddingTop: '0.25rem' }}>
                                    <h2
                                        className="display"
                                        style={{ fontSize: '1.6rem', color: 'var(--color-ink)', marginBottom: '0.6rem' }}
                                    >
                                        {step.title}
                                    </h2>
                                    <p style={{ fontSize: '0.95rem', color: 'var(--color-ink-muted)', lineHeight: 1.75 }}>
                                        {step.body}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div style={{ marginTop: '3rem', marginBottom: '3rem' }}>
                        <AtivoCard id="ghostwriting" />
                    </div>

                    <div
                        style={{
                            marginTop: '3rem',
                            padding: '2rem 2.5rem',
                            backgroundColor: 'var(--color-cream)',
                            borderLeft: '3px solid var(--color-gold)',
                        }}
                    >
                        <p style={{ fontSize: '1.0625rem', color: 'var(--color-ink)', lineHeight: 1.7, margin: 0 }}>
                            <strong style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem' }}>
                                Por que essa ordem importa:
                            </strong>{' '}
                            escrever antes do dossiê pronto gera retrabalho. Editar antes de terminar de escrever
                            trava o texto. Cada etapa existe para proteger a seguinte.
                        </p>
                    </div>

                    <div style={{ marginTop: '3rem', textAlign: 'center' }}>
                        <a href={WA} target="_blank" rel="noopener noreferrer" className="btn-dark">
                            Quero começar meu processo
                        </a>
                    </div>
                </div>
            </section>

            <JourneySidebar />
            <FloatingWhatsApp />
        </main>
    )
}
