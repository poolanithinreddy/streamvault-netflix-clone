import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useRef } from 'react'
import MovieCard from '../cards/MovieCard.jsx'
import { RowSkeleton } from '../ui/Skeleton.jsx'

export default function ContentRow({ title, items = [], loading, mediaType, seeAll }) {
  const ref = useRef(null)

  function scrollBy(direction) {
    const width = ref.current?.clientWidth || 900
    ref.current?.scrollBy({ left: direction * Math.round(width * 0.8), behavior: 'smooth' })
  }

  return (
    <section className="group px-4 py-6 md:px-12">
      <div className="mb-3 flex items-end justify-between">
        <h2 className="text-xl font-bold md:text-2xl">{title}</h2>
        {seeAll && <a className="text-sm font-bold text-vault-muted hover:text-white" href={seeAll}>See All</a>}
      </div>
      {loading ? <RowSkeleton /> : (
        <div className="relative">
          <button onClick={() => scrollBy(-1)} aria-label="Scroll left" className="absolute left-0 top-1/2 z-20 hidden -translate-y-1/2 rounded-full bg-black/70 p-2 opacity-0 transition group-hover:opacity-100 md:block"><ChevronLeft /></button>
          <div ref={ref} className="scrollbar-hide grid auto-cols-[calc(50%-0.375rem)] grid-flow-col gap-3 overflow-x-auto scroll-smooth sm:auto-cols-[calc(25%-0.6rem)] lg:auto-cols-[calc(16.666%-0.7rem)]">
            {items.map((item) => <MovieCard item={item} mediaType={mediaType} key={`${item.media_type || mediaType}-${item.id}`} />)}
          </div>
          <button onClick={() => scrollBy(1)} aria-label="Scroll right" className="absolute right-0 top-1/2 z-20 hidden -translate-y-1/2 rounded-full bg-black/70 p-2 opacity-0 transition group-hover:opacity-100 md:block"><ChevronRight /></button>
        </div>
      )}
    </section>
  )
}
