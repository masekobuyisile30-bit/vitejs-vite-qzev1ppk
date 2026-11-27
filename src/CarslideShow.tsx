import { useState, useEffect } from 'react'
import { ChevronRight, ChevronLeft } from 'lucide-react'

function CarSlideshow({ images, name }: { images: string[]; name: string }) {
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    if (images.length < 2) return
    const timer = window.setInterval(() => setActiveIndex((index) => (index + 1) % images.length), 4500)
    return () => window.clearInterval(timer)
  }, [images.length])

  const go = (direction: number) => setActiveIndex((index) => (index + direction + images.length) % images.length)

  return (
    <div className="relative w-full h-full min-h-56 sm:min-h-64 overflow-hidden bg-jc-ivory">
      {images.map((image, index) => (
        <img
          key={image}
          src={image}
          alt={`${name} photograph ${index + 1}`}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${index === activeIndex ? 'opacity-100' : 'opacity-0'}`}
          loading={index === 0 ? 'eager' : 'lazy'}
        />
      ))}
      {images.length > 1 && (
        <>
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label={`Previous ${name} photo`}
            className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/85 p-2 text-jc-charcoal shadow hover:bg-white"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label={`Next ${name} photo`}
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/85 p-2 text-jc-charcoal shadow hover:bg-white"
          >
            <ChevronRight size={20} />
          </button>
          <div className="absolute bottom-3 inset-x-0 flex justify-center gap-2" aria-label={`${name} photo pagination`}>
            {images.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Show photo ${index + 1}`}
                aria-current={index === activeIndex}
                className={`h-2 rounded-full transition-all ${index === activeIndex ? 'w-5 bg-jc-rose' : 'w-2 bg-white/80'}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  )
}

export default CarSlideshow