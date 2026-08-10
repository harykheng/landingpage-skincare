import { useState } from 'react'
import Reveal from './Reveal'

const amSteps = [
  { code: 'AM · 01', name: 'Gentle Cleanser', note: 'Bersihin tanpa bikin kering' },
  { code: 'AM · 02', name: 'Niacinamide Serum', note: 'Meredam kemerahan, cerahin bertahap' },
  { code: 'AM · 03', name: 'Moisturizer + SPF', note: 'Wajib, walau di rumah' },
]

const pmSteps = [
  { code: 'PM · 01', name: 'Double Cleanse', note: 'Angkat sisa sunscreen & polusi seharian' },
  { code: 'PM · 02', name: 'Ceramide Serum', note: 'Perbaiki skin barrier selagi tidur' },
  { code: 'PM · 03', name: 'Night Moisturizer', note: 'Kunci kelembapan sampai pagi' },
]

function StepList({ steps }) {
  return (
    <ol className="divide-y divide-line">
      {steps.map((step) => (
        <li key={step.code} className="flex items-start gap-4 py-5">
          <span className="mt-0.5 shrink-0 font-mono text-xs text-flush">{step.code}</span>
          <div>
            <p className="font-medium text-ink">{step.name}</p>
            <p className="mt-1 text-sm text-ink/65">{step.note}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}

export default function Routine() {
  const [tab, setTab] = useState('am')

  return (
    <section id="rutin" className="px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <h2 className="font-display text-3xl tracking-tight text-ink md:text-4xl">
            Pagi ringan, malam yang benerin.
          </h2>
          <p className="mt-3 max-w-md text-ink/70">
            Urutan itu penting. Ini rutin dasar yang kami sarankan — bisa disesuaikan sama kondisi kulit kamu.
          </p>
        </Reveal>

        <div className="mt-10 md:hidden">
          <div className="inline-flex rounded-full border border-line p-1">
            <button
              type="button"
              onClick={() => setTab('am')}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-colors ${
                tab === 'am' ? 'bg-forest text-bg' : 'text-ink/70'
              }`}
              aria-pressed={tab === 'am'}
            >
              Rutin Pagi
            </button>
            <button
              type="button"
              onClick={() => setTab('pm')}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-colors ${
                tab === 'pm' ? 'bg-forest text-bg' : 'text-ink/70'
              }`}
              aria-pressed={tab === 'pm'}
            >
              Rutin Malam
            </button>
          </div>
          <div className="mt-6">{tab === 'am' ? <StepList steps={amSteps} /> : <StepList steps={pmSteps} />}</div>
        </div>

        <div className="mt-14 hidden gap-12 md:grid md:grid-cols-2">
          <Reveal>
            <h3 className="font-display text-xl text-forest">Rutin Pagi</h3>
            <div className="mt-4">
              <StepList steps={amSteps} />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <h3 className="font-display text-xl text-forest">Rutin Malam</h3>
            <div className="mt-4">
              <StepList steps={pmSteps} />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
