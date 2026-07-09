import Nav from '@/components/Nav'
import FloatingWhatsApp from '@/components/FloatingWhatsApp'
import AtivoCard from '@/components/AtivoCard'
import JourneySidebar from '@/components/JourneySidebar'

const WA = 'https://wa.me/5521983461734?text=Ol%C3%A1%20Orlando%2C%20sinto%20que%20tenho%20conhecimento%20disperso%20e%20quero%20come%C3%A7ar%20pela%20clareza.'

export default function MentoriaPage() {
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
                <div className="wrap" style={{ maxWidth: '44rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                        <span className="gold-bar" />
                        <span className="eyebrow" style={{ color: 'var(--color-gold)' }}>Etapa I · Mentoria</span>
                    </div>
                    <h1
                        className="display"
                        style={{ fontSize: 'clamp(2.25rem, 5vw, 3.5rem)', color: 'var(--color-ink)', marginBottom: '1.5rem' }}
                    >
                        Antes de escrever, entenda exatamente o que você tem a dizer.
                    </h1>
                    <p style={{ fontSize: '1.05rem', color: 'var(--color-ink-muted)', lineHeight: 1.75, maxWidth: '38rem' }}>
                        Quem chega aqui não tem falta de conhecimento — tem excesso de ideias sem
                        recorte, sem linha narrativa, sem saber qual delas realmente merece virar
                        livro. A Mentoria existe para resolver isso primeiro.
                    </p>
                </div>
            </section>

            <section style={{ backgroundColor: 'var(--color-white)' }} className="section-pad">
                <div className="wrap" style={{ maxWidth: '44rem' }}>
                    <div style={{ marginBottom: '3.5rem' }}>
                        <h2 className="display" style={{ fontSize: '1.6rem', color: 'var(--color-ink)', marginBottom: '1rem' }}>
                            Para quem é
                        </h2>
                        <p style={{ fontSize: '0.98rem', color: 'var(--color-ink-muted)', lineHeight: 1.8 }}>
                            Especialistas, mentores e empresários com conhecimento confuso, disperso,
                            sem recorte ou linha narrativa clara — que sentem que existe um livro
                            ali dentro, mas não sabem qual é.
                        </p>
                    </div>

                    <div style={{ marginBottom: '3.5rem' }}>
                        <AtivoCard id="mentoria" />
                    </div>

                    <div style={{ marginBottom: '3.5rem' }}>
                        <h2 className="display" style={{ fontSize: '1.6rem', color: 'var(--color-ink)', marginBottom: '1rem' }}>
                            Depois da clareza
                        </h2>
                        <p style={{ fontSize: '0.98rem', color: 'var(--color-ink-muted)', lineHeight: 1.8 }}>
                            Com a Arquitetura Editorial em mãos, o próximo passo natural é a
                            escrita —{' '}
                            <a href="/ghostwriting" style={{ color: 'var(--color-gold)', textDecoration: 'underline' }}>
                                conheça o Ghostwriting
                            </a>
                            .
                        </p>
                    </div>

                    <div style={{ textAlign: 'center' }}>
                        <a href={WA} target="_blank" rel="noopener noreferrer" className="btn-dark">
                            Começar pela clareza
                        </a>
                    </div>
                </div>
            </section>

            <JourneySidebar />
            <FloatingWhatsApp />
        </main>
    )
}
