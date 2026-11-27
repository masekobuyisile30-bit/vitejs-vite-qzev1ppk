import { useEffect, useState } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { cars } from './cars'

type SlideshowProps = {
  images: string[]
  name: string
}

function CarSlideshow({ images, name }: SlideshowProps) {
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    if (images.length < 2) return

    const timer = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % images.length)
    }, 4500)

    return () => window.clearInterval(timer)
  }, [images.length])

  const go = (direction: number) => {
    setActiveIndex((index) => (index + direction + images.length) % images.length)
  }

  return (
    <div className="relative w-full h-full min-h-56 sm:min-h-64 overflow-hidden bg-jc-ivory">
      {images.map((image, index) => (
        <img
          key={image}
          src={image}
          alt={`${name} photograph ${index + 1}`}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
            index === activeIndex ? 'opacity-100' : 'opacity-0'
          }`}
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
                className={`h-2 rounded-full transition-all ${
                  index === activeIndex ? 'w-5 bg-jc-rose' : 'w-2 bg-white/80'
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  )
}

type CarsSectionProps = {
  currentPage: string
  WHATSAPP: string
}

export default function CarsSection({ currentPage, WHATSAPP }: CarsSectionProps) {
  return (
    <>
      {currentPage === 'cars' && (
        <div className="pt-24 md:pt-32 pb-16 md:pb-24 min-h-screen bg-jc-ivory page-transition">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-10 md:mb-16">
              <h1 className="font-serif text-3xl sm:text-4xl md:text-6xl text-jc-charcoal mb-3 md:mb-4">
                The Fleet
              </h1>
              <p className="text-jc-charcoal/50 text-xs md:text-sm tracking-widest uppercase">
                Arrive in absolute luxury
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              {cars.map((car) => (
                <div
                  key={car.id}
                  className="group bg-white border border-jc-rose/20 flex flex-col md:flex-row overflow-hidden hover:shadow-2xl transition-all duration-500"
                >
                  <div className="w-full md:w-1/2 h-56 sm:h-64 md:h-auto overflow-hidden">
                    <CarSlideshow images={car.images} name={car.name} />
                  </div>

                  <div className="w-full md:w-1/2 p-6 md:p-8 flex flex-col justify-center">
                    <h3 className="font-serif text-xl md:text-2xl text-jc-charcoal mb-2">
                      {car.name}
                    </h3>
                    <p className="text-jc-rose font-medium mb-3 md:mb-4">{car.price}</p>
                    <p className="text-sm text-jc-charcoal/60 mb-5 md:mb-6">{car.desc}</p>
                    <a
                      href={`${WHATSAPP}?text=${encodeURIComponent(
                        `Hi Jaded, I would like to enquire about renting the ${car.name}.`,
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-jc-rose hover:text-[#C28F8F] transition-colors duration-300"
                    >
                      Enquire Now <ArrowRight size={14} />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  )
}