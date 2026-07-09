// Som curto e sintetizado ao vivo (Web Audio API) — sem depender de nenhum
// arquivo de áudio externo. Tom mais agudo ao adicionar, mais grave ao remover.
export function playChime(kind: 'add' | 'remove' = 'add') {
    if (typeof window === 'undefined') return

    try {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
        const ctx = new AudioCtx()
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()

        osc.type = 'sine'
        const freq = kind === 'add' ? 660 : 420
        osc.frequency.setValueAtTime(freq, ctx.currentTime)
        osc.frequency.exponentialRampToValueAtTime(
            kind === 'add' ? freq * 1.5 : freq * 0.7,
            ctx.currentTime + 0.09
        )

        gain.gain.setValueAtTime(0.0001, ctx.currentTime)
        gain.gain.exponentialRampToValueAtTime(0.1, ctx.currentTime + 0.01)
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.2)

        osc.connect(gain)
        gain.connect(ctx.destination)
        osc.start()
        osc.stop(ctx.currentTime + 0.22)
        osc.onended = () => ctx.close()
    } catch {
        // Web Audio indisponível (navegador antigo, política de autoplay) — ignora silenciosamente
    }
}
