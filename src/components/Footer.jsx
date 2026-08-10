import { AtSign, MessageCircle } from 'lucide-react'
import Reveal from './Reveal'

const socials = [
  { label: 'Instagram', href: 'https://instagram.com/{{PLACEHOLDER_INSTAGRAM_HANDLE}}' },
  { label: 'TikTok', href: 'https://tiktok.com/@{{PLACEHOLDER_TIKTOK_HANDLE}}' },
  { label: 'Shopee', href: 'https://shopee.co.id/{{PLACEHOLDER_SHOPEE_URL}}' },
  { label: 'Tokopedia', href: 'https://tokopedia.com/{{PLACEHOLDER_TOKOPEDIA_URL}}' },
]

export default function Footer() {
  return (
    <footer className="border-t border-line bg-mono-panel px-5 py-16 md:px-8">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <h2 className="font-display text-2xl tracking-tight text-ink md:text-3xl">
            Mulai dari rutin yang benar, bukan produk yang banyak.
          </h2>
        </Reveal>

        <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <a
            href="https://wa.me/{{WHATSAPP_NUMBER_PLACEHOLDER}}"
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-fit items-center gap-2 rounded-full bg-forest px-6 py-3.5 text-sm font-medium text-bg transition-colors hover:bg-forest/90"
          >
            <MessageCircle size={16} />
            Chat kami di WhatsApp — 0812-xxxx-xxxx
          </a>

          <nav className="flex flex-wrap gap-x-6 gap-y-2">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="text-sm text-ink/70 transition-colors hover:text-forest"
              >
                {social.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-line pt-6 text-xs text-ink/40 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-1.5">
            <AtSign size={12} />
            <span className="font-mono">arunika.id</span>
          </p>
          <p>© 2026 Arunika. Dibuat oleh Studio Harel.</p>
        </div>
      </div>
    </footer>
  )
}
