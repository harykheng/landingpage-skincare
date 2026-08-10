import { useState } from 'react'
import { Menu, X } from 'lucide-react'

const links = [
  { label: 'Produk', href: '#produk' },
  { label: 'Rutin', href: '#rutin' },
  { label: 'Tentang', href: '#tentang' },
  { label: 'Testimoni', href: '#testimoni' },
]

export default function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/90 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 md:px-8">
        <a href="#top" className="font-display text-xl tracking-tight text-ink">
          arunika
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-ink/80 transition-colors hover:text-forest"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="https://shopee.co.id/{{PLACEHOLDER_SHOPEE_URL}}"
          target="_blank"
          rel="noreferrer"
          className="hidden rounded-full bg-forest px-5 py-2.5 text-sm font-medium text-bg transition-colors hover:bg-forest/90 md:inline-block"
        >
          Belanja di Shopee
        </a>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-full border border-line p-2 text-ink md:hidden"
          aria-label={open ? 'Tutup menu' : 'Buka menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-line bg-bg px-5 pb-6 md:hidden">
          <nav className="flex flex-col gap-4 pt-4">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-base text-ink/80 transition-colors hover:text-forest"
              >
                {link.label}
              </a>
            ))}
            <a
              href="https://shopee.co.id/{{PLACEHOLDER_SHOPEE_URL}}"
              target="_blank"
              rel="noreferrer"
              className="mt-2 rounded-full bg-forest px-5 py-3 text-center text-sm font-medium text-bg"
            >
              Belanja di Shopee
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
