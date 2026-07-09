const WA =
    'https://wa.me/5521983461734?text=Ol%C3%A1%20Orlando%2C%20quero%20entender%20qual%20etapa%20da%20jornada%20faz%20sentido%20para%20mim.'

export default function CTAFinal() {
    return (
        <section
            id="cta-final"
            style={{
                padding: '6rem 1.5rem',
                backgroundColor: 'var(--color-navy)',
                color: 'var(--color-white)',
                textAlign: 'center',
            }}
        >
            <div
                style={{
                    maxWidth: '700px',
                    margin: '0 auto',
                }}
            >
                <h2
                    className="display"
                    style={{
                        fontSize: 'clamp(2rem, 4vw, 3rem)',
                        marginBottom: '1.5rem',
                        color: 'var(--color-white)',
                    }}
                >
                    Se existe um livro dentro da sua experiência...
                    <br />
                    o próximo passo não é escrever sozinho.
                </h2>

                <p
                    style={{
                        fontSize: '1.1rem',
                        color: 'rgba(255,255,255,0.7)',
                        marginBottom: '2.5rem',
                    }}
                >
                    É descobrir qual etapa da jornada faz sentido para você agora.
                </p>

                <a
                    href={WA}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                        display: 'inline-block',
                        backgroundColor: '#ffffff',
                        color: 'var(--color-navy)',
                        padding: '1rem 2rem',
                        fontWeight: 600,
                        textDecoration: 'none',
                        fontSize: '0.9rem',
                        letterSpacing: '0.05em',
                    }}
                >
                    QUERO ENTENDER MEU CAMINHO
                </a>

                <p
                    style={{
                        fontSize: '0.8rem',
                        color: 'rgba(255,255,255,0.5)',
                        marginTop: '1.25rem',
                    }}
                >
                    Sem compromisso. Vamos entender seu projeto primeiro.
                </p>
            </div>
        </section>
    )
}
