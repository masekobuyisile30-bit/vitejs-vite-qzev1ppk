import { galleryImages } from './cars'

type Props = {
  currentPage: string
}

export default function GallerySection({ currentPage }: Props) {
  return (
    <>
      {currentPage === 'gallery' && (
        <div className="pt-24 md:pt-32 pb-16 md:pb-24 min-h-screen bg-jc-ivory page-transition">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-10 md:mb-16">
              <h1 className="font-serif text-3xl sm:text-4xl md:text-6xl text-jc-charcoal mb-3 md:mb-4">
                The Gallery
              </h1>
              <p className="text-jc-charcoal/50 text-xs md:text-sm tracking-widest uppercase">
                Real moments in Jaded
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
              {galleryImages.map(({ image, name }, index) => (
                <div
                  key={`${name}-${index}`}
                  className="aspect-[3/4] overflow-hidden bg-white shadow-sm hover:shadow-xl transition-all duration-500"
                >
                  <img
                    src={image}
                    alt={name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  )
}