import Nav from '@/components/Nav'
import FloatingWhatsApp from '@/components/FloatingWhatsApp'
import AtivoCard from '@/components/AtivoCard'
import JourneySidebar from '@/components/JourneySidebar'

const WA = 'https://wa.me/5521983461734?text=Ol%C3%A1%20Orlando%2C%20j%C3%A1%20tenho%20material%2Fmanuscrito%20e%20quero%20entender%20o%20processo%20de%20publica%C3%A7%C3%A3o.'

export default function PublicacaoPage() {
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
                        <span className="eyebrow" style={{ color: 'var(--color-gold)' }}>Etapa III · Publicação</span>
                    </div>
                    <h1
                        className="display"
                        style={{ fontSize: 'clamp(2.25rem, 5vw, 3.5rem)', color: 'var(--color-ink)', marginBottom: '1.5rem' }}
                    >
                        Antes de publicar, seu livro precisa estar pronto para existir como obra.
                    </h1>
                    <p style={{ fontSize: '1.05rem', color: 'var(--color-ink-muted)', lineHeight: 1.75, maxWidth: '38rem' }}>
                        A maioria dos autores acha que terminou quando termina de escrever. Mas sem
                        a base editorial correta, o livro fica vulnerável, invisível no mercado ou
                        travado para publicação profissional.
                    </p>
                </div>
            </section>

            <section style={{ backgroundColor: 'var(--color-white)' }} className="section-pad">
                <div className="wrap" style={{ maxWidth: '44rem' }}>
                    <div style={{ marginBottom: '3.5rem' }}>
                        <AtivoCard id="publicacao" />
                    </div>

                    <div style={{ marginBottom: '3.5rem' }}>
                        <h2 className="display" style={{ fontSize: '1.6rem', color: 'var(--color-ink)', marginBottom: '1rem' }}>
                            E depois?
                        </h2>
                        <p style={{ fontSize: '0.98rem', color: 'var(--color-ink-muted)', lineHeight: 1.8 }}>
                            Depois que o livro nasce, ele chega ao leitor pela{' '}
                            <a
                                href="https://www.braryeditora.com/braryon"
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{ color: 'var(--color-gold)', textDecoration: 'underline' }}
                            >
                                Brary On
                            </a>
                            , nossa livraria online — venda e envio cuidados por nós, do clique à
                            porta de casa.
                        </p>
                    </div>

                    <div style={{ textAlign: 'center' }}>
                        <a href={WA} target="_blank" rel="noopener noreferrer" className="btn-dark">
                            Quero publicar corretamente
                        </a>
                    </div>
                </div>
            </section>

            <JourneySidebar />
            <FloatingWhatsApp />
        </main>
    )
}
