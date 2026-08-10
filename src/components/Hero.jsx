import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, AtSign } from 'lucide-react'
import TextureSwipe from './TextureSwipe'

export default function Hero() {
  const prefersReducedMotion = useReducedMotion()

  const fadeUp = (delay) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
        }

  const float = (duration = 4, delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          animate: { y: [0, -8, 0] },
          transition: { duration, delay, repeat: Infinity, ease: 'easeInOut' },
        }

  return (
    <section id="top" className="relative overflow-hidden px-5 pt-12 pb-20 md:px-8 md:pt-20 md:pb-28">
      <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[1fr_1.1fr] md:gap-8">
        <div className="relative -mx-5 md:mx-0">
          <TextureSwipe className="w-full max-w-none opacity-90 md:max-w-full" />
        </div>

        <div className="relative">
          <motion.div {...float(4.5, 1.2)}>
            <motion.h1
              {...fadeUp(0.3)}
              className="font-display text-[2.5rem] leading-[1.08] tracking-tight text-ink sm:text-5xl md:text-[3.4rem]"
            >
              Skincare yang jujur soal kandungannya.
            </motion.h1>
          </motion.div>

          <motion.div {...float(5, 1.4)}>
            <motion.p {...fadeUp(0.45)} className="mt-5 max-w-md text-base leading-relaxed text-ink/75 md:text-lg">
              Nggak ada klaim instan. Cuma bahan aktif dengan persentase yang jelas, dan rutin yang konsisten.
            </motion.p>
          </motion.div>

          <motion.div {...fadeUp(0.6)} className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#rutin"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-forest px-6 py-3.5 text-sm font-medium text-bg transition-colors hover:bg-forest/90"
            >
              Lihat Rutinnya
              <ArrowRight size={16} />
            </a>
            <a
              href="https://instagram.com/{{PLACEHOLDER_INSTAGRAM_HANDLE}}"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-line px-6 py-3.5 text-sm font-medium text-ink transition-colors hover:border-forest hover:text-forest"
            >
              <AtSign size={16} />
              Follow @arunika.id
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
