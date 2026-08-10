// CSS-only illustrated bottle shape — stand-in for real product photography.
// {{PRODUCT_PHOTO_PLACEHOLDER}}: swap this component for an <img> of the actual product shot.
export default function ProductBottle({ tone = 'forest' }) {
  const capColor = tone === 'forest' ? 'bg-forest' : 'bg-flush'

  return (
    <div className="flex h-40 items-end justify-center" aria-hidden="true">
      <div className="relative flex flex-col items-center">
        <div className={`h-3 w-8 rounded-t-sm ${capColor}`} />
        <div className="h-2 w-10 rounded-sm bg-ink/10" />
        <div className="h-28 w-20 rounded-2xl border border-line bg-bg" />
      </div>
    </div>
  )
}
