import Reveal from './Reveal'

const ingredients = [
  {
    percent: '2%',
    name: 'Niacinamide',
    note: 'Meredam kemerahan & bekas jerawat',
  },
  {
    percent: '5%',
    name: 'Ceramide',
    note: 'Memperkuat skin barrier',
  },
  {
    percent: '1%',
    name: 'Squalane',
    note: 'Melembapkan tanpa terasa berat',
  },
  {
    percent: '0.5%',
    name: 'Panthenol',
    note: 'Menenangkan kulit yang gampang sensitif',
  },
]

export default function Ingredients() {
  return (
    <section id="tentang" className="px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <h2 className="font-display text-3xl tracking-tight text-ink md:text-4xl">Kandungan, bukan janji.</h2>
          <p className="mt-3 max-w-lg text-ink/70">
            Kami cantumin persentase asli di setiap kemasan. Bukan cuma di landing page.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ingredients.map((item, i) => (
            <Reveal key={item.name} delay={i * 0.06}>
              <div className="h-full rounded-2xl bg-mono-panel p-6">
                <p className="font-mono text-2xl text-forest">{item.percent}</p>
                <p className="mt-3 font-medium text-ink">{item.name}</p>
                <p className="mt-1 text-sm text-ink/65">{item.note}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
