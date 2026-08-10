import Reveal from './Reveal'

const testimonials = [
  {
    quote: 'Kulit aku jadi lebih kalem, nggak gampang merah lagi setelah rutin sebulan.',
    name: 'Nadia, 27',
  },
  {
    quote: 'Suka karena persentasenya jelas, jadi ngerti apa yang aku pakai tiap hari.',
    name: 'Rania, 24',
  },
  {
    quote: 'Teksturnya ringan, cocok dipakai layering pagi maupun malam.',
    name: 'Cynthia, 31',
  },
]

export default function Testimonials() {
  return (
    <section id="testimoni" className="px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <h2 className="font-display text-3xl tracking-tight text-ink md:text-4xl">Testimoni</h2>
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {testimonials.map((item, i) => (
            <Reveal key={item.name} delay={i * 0.08}>
              <blockquote className="h-full rounded-2xl bg-mono-panel p-6">
                <p className="text-ink/85 leading-relaxed">&ldquo;{item.quote}&rdquo;</p>
                <footer className="mt-4 text-sm text-ink/55">{item.name}</footer>
              </blockquote>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
