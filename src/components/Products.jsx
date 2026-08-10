import Reveal from './Reveal'
import ProductBottle from './ProductBottle'

const products = [
  {
    name: 'Gentle Cleanser',
    desc: 'Pembersih harian, pH seimbang, nggak bikin kulit ketarik.',
    price: 'Rp 89.000',
    tone: 'forest',
  },
  {
    name: 'Niacinamide Serum 2%',
    desc: 'Meredam kemerahan dan bekas jerawat secara bertahap.',
    price: 'Rp 129.000',
    tone: 'flush',
  },
  {
    name: 'Ceramide Night Cream',
    desc: 'Memperbaiki skin barrier selagi kamu tidur.',
    price: 'Rp 159.000',
    tone: 'forest',
  },
  {
    name: 'Moisturizer + SPF 30',
    desc: 'Lembap seharian, lindungin dari sinar UV.',
    price: 'Rp 139.000',
    tone: 'flush',
  },
]

export default function Products() {
  return (
    <section id="produk" className="px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <h2 className="font-display text-3xl tracking-tight text-ink md:text-4xl">Produk</h2>
          <p className="mt-3 max-w-md text-ink/70">Empat produk inti untuk rutin pagi dan malam.</p>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product, i) => (
            <Reveal key={product.name} delay={i * 0.06}>
              <div className="group h-full rounded-2xl border border-line bg-bg p-6 transition-colors hover:border-flush">
                <ProductBottle tone={product.tone} />
                <h3 className="mt-5 font-medium text-ink">{product.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/65">{product.desc}</p>
                <div className="mt-5 flex items-center justify-between">
                  <span className="font-mono text-sm text-ink/80">{product.price}</span>
                  <a
                    href="https://shopee.co.id/{{PLACEHOLDER_SHOPEE_URL}}"
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full bg-forest px-4 py-2 text-xs font-medium text-bg transition-colors group-hover:bg-flush group-hover:text-ink"
                  >
                    Beli
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
