import { motion, useReducedMotion } from 'framer-motion'

const PATH_START =
  'M 20 140 C 10 90 70 40 160 25 C 230 14 260 55 330 35 C 420 10 500 45 545 95 C 585 140 560 195 505 210 C 460 222 430 195 370 205 C 300 217 260 260 190 250 C 110 239 90 200 55 190 C 25 181 28 175 20 140 Z'

const PATH_END =
  'M 35 155 C 15 105 55 50 140 35 C 200 25 245 62 320 45 C 410 25 510 30 555 85 C 590 130 555 205 490 200 C 440 197 425 165 365 185 C 295 208 270 245 195 235 C 120 225 105 210 60 200 C 22 192 42 190 35 155 Z'

export default function TextureSwipe({ className }) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <svg
      className={className}
      viewBox="0 0 600 300"
      fill="none"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <motion.path
        fill="var(--color-forest)"
        initial={{ d: PATH_START, opacity: 0 }}
        animate={{
          d: prefersReducedMotion ? PATH_START : [PATH_START, PATH_END, PATH_START],
          opacity: 1,
        }}
        transition={{
          d: { duration: 2, ease: [0.22, 1, 0.36, 1], repeat: Infinity, delay: 0.2 },
          opacity: { duration: 0.8, ease: 'easeOut' },
        }}
      />
    </svg>
  )
}
