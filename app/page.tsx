import Nav from '@/components/Nav'
import Hero from '@/components/Hero'
import Problem from '@/components/Problem'
import Journey from '@/components/Journey'
import Authority from '@/components/Authority'
import TestimonialsVideo from '@/components/TestimonialsVideo'
import Objections from '@/components/Objections'
import CTAFinal from '@/components/CTAFinal'
import FloatingWhatsApp from '@/components/FloatingWhatsApp'

export default function Home() {
  return (
    <main style={{ paddingTop: '88px' }}>
      <Nav />
      <Hero />
      <Problem />
      <Journey />
      <Authority />
      <TestimonialsVideo />
      <Objections />
      <CTAFinal />
      <FloatingWhatsApp />
    </main>
  )
}