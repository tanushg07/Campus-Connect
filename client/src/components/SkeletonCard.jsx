export default function SkeletonCard() {
  return (
    <div className="glass rounded-2xl p-5 overflow-hidden">
      <div className="flex items-start gap-3 mb-4">
        <div className="w-12 h-12 rounded-2xl shimmer-bg flex-shrink-0" />
        <div className="flex-1 space-y-2">
          <div className="h-4 w-32 rounded-lg shimmer-bg" />
          <div className="h-3 w-24 rounded-lg shimmer-bg" />
        </div>
        <div className="w-14 h-14 rounded-full shimmer-bg" />
      </div>
      <div className="space-y-2 mb-4">
        <div className="h-3 w-full rounded-lg shimmer-bg" />
        <div className="h-3 w-4/5 rounded-lg shimmer-bg" />
      </div>
      <div className="flex gap-1.5 mb-4">
        {[60, 80, 50, 70].map(w => (
          <div key={w} className="h-5 rounded-full shimmer-bg" style={{ width: `${w}px` }} />
        ))}
      </div>
      <div className="flex gap-2">
        <div className="flex-1 h-9 rounded-xl shimmer-bg" />
        <div className="flex-1 h-9 rounded-xl shimmer-bg" />
      </div>
    </div>
  )
}
