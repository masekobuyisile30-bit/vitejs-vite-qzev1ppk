import { ArrowRight, Star } from 'lucide-react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Autoplay } from 'swiper/modules'
import type { Dress } from './dresses'
import { cars, galleryImages } from './cars'

type Page = 'home' | 'dresses' | 'cars' | 'why-us' | 'gallery' | 'contact'

type Props = {
  currentPage: Page
  featuredDresses: Dress[]
  openProduct: (dress: Dress) => void
  navigateTo: (page: Page) => void
  WHATSAPP: string
  HERO_VIDEO: string
  POSTER_IMAGE: string
  ATELIER_IMAGE: string
}

export default function HomeSection({
  currentPage,
  featuredDresses,
  openProduct,
  navigateTo,
  WHATSAPP,
  HERO_VIDEO,
  POSTER_IMAGE,
  ATELIER_IMAGE,
}: Props) {
  return (
    <>
      {currentPage === 'home' && (
        <div className="page-transition">
          <section id="home" className="relative min-h-[100svh] flex items-center justify-center overflow-hidden bg-jc-charcoal">
            <div className="absolute inset-0 z-0">
              <video
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                poster={POSTER_IMAGE}
                className="absolute inset-0 w-full h-full object-cover object-top video-fade-in brightness-110 contrast-105 saturate-105"
              >
                <source src={HERO_VIDEO} type="video/mp4" />
              </video>

              <div
                className="absolute inset-0 z-10 pointer-events-none"
                style={{
                  maskImage: 'linear-gradient(to bottom, transparent 0%, black 5%, black 95%, transparent 100%)',
                  WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 5%, black 95%, transparent 100%)',
                }}
              />
              <div className="absolute inset-0 bg-[#1C1512]/15 z-10" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#1C1512]/60 via-[#1C1512]/25 to-transparent md:from-[#1C1512]/55 md:via-[#1C1512]/20 z-10" />
              <div
                className="absolute inset-0 pointer-events-none z-10"
                style={{
                  background: 'radial-gradient(ellipse 55% 70% at 22% 55%, rgba(28,21,18,0.45) 0%, rgba(28,21,18,0.15) 45%, transparent 75%)',
                }}
              />
              <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#1C1512]/40 to-transparent z-10" />
            </div>

            <div className="relative z-20 w-full max-w-7xl px-4 sm:px-6 pt-24 md:pt-20">
              <div className="max-w-lg">
                <div className="inline-flex items-center gap-2 mb-4 md:mb-6">
                  <Star size={12} className="text-[#FFB3C1] md:w-3.5 md:h-3.5" />
                  <span className="text-[9px] md:text-[10px] font-bold tracking-[0.25em] md:tracking-[0.3em] uppercase text-[#FFB3C1] drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)]">
                    Luxury rentals and custom-made dresses
                  </span>
                </div>
                <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-serif text-white leading-[0.95] mb-4 md:mb-6 drop-shadow-[0_2px_12px_rgba(0,0,0,0.7)]">
                  Rent Elegance. <br /> Rent <span className="text-[#FFB3C1] drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)]">Jaded.</span>
                </h1>
                <p className="text-sm sm:text-base md:text-lg text-white/90 mb-8 md:mb-10 font-light tracking-wide drop-shadow-[0_1px_6px_rgba(0,0,0,0.75)] max-w-md">
                  Step into a world of elegance. Rent luxury designer gowns or commission a custom piece for your unforgettable moments.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
                  <button
                    onClick={() => navigateTo('dresses')}
                    className="bg-[#FFB3C1] text-jc-charcoal px-8 md:px-10 py-3.5 md:py-4 rounded-full text-[11px] md:text-xs font-bold tracking-widest uppercase hover:bg-white transition-all duration-300 shadow-lg flex items-center justify-center gap-2"
                  >
                    Enter the Collection <ArrowRight size={16} />
                  </button>
                  <a
                    href={WHATSAPP}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border border-white text-white px-8 md:px-10 py-3.5 md:py-4 rounded-full text-[11px] md:text-xs font-bold tracking-widest uppercase hover:bg-white hover:text-jc-charcoal transition-all duration-300 flex items-center justify-center backdrop-blur-[2px]"
                  >
                    Book a Private Fitting
                  </a>
                </div>
              </div>
            </div>
          </section>

          <section className="py-20 md:py-32 bg-white">
            <div className="max-w-4xl mx-auto px-6 text-center">
              <p className="text-jc-rose text-[10px] md:text-xs font-bold tracking-[0.3em] uppercase mb-6 md:mb-8">The Jaded Philosophy</p>
              <h2 className="font-serif text-2xl sm:text-3xl md:text-5xl text-jc-charcoal leading-[1.15] mb-6 md:mb-8">
                Luxury shouldn't be<br className="hidden sm:block" /> worn once and forgotten.
              </h2>
              <p className="text-sm md:text-base text-jc-charcoal/60 font-light leading-relaxed max-w-xl mx-auto mb-8 md:mb-10">
                We curate gowns that feel like they were made for you — because the moment should be unforgettable, even if the dress is borrowed.
              </p>
              <button
                onClick={() => navigateTo('why-us')}
                className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-jc-rose hover:text-[#C28F8F] transition-colors duration-300"
              >
                Read Our Story <ArrowRight size={14} />
              </button>
            </div>
          </section>

          <section className="py-16 md:py-24 bg-jc-ivory">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <div className="flex flex-col md:flex-row justify-between md:items-end gap-4 mb-8 md:mb-12">
                <div>
                  <h2 className="font-serif text-2xl sm:text-3xl md:text-5xl text-jc-charcoal mb-2">Featured Silhouettes</h2>
                  <p className="text-jc-charcoal/50 text-xs md:text-sm tracking-widest uppercase">A glimpse of the collection</p>
                </div>
                <button
                  onClick={() => navigateTo('dresses')}
                  className="hidden md:inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-jc-rose hover:text-[#C28F8F] transition-colors duration-300"
                >
                  View All Dresses <ArrowRight size={14} />
                </button>
              </div>

              <Swiper
                modules={[Navigation, Pagination, Autoplay]}
                navigation
                pagination={{ clickable: true }}
                autoplay={{ delay: 4000, disableOnInteraction: false }}
                loop
                speed={600}
                spaceBetween={16}
                slidesPerView={1}
                breakpoints={{
                  640: { slidesPerView: 2, spaceBetween: 24 },
                  1024: { slidesPerView: 3, spaceBetween: 28 },
                }}
                className="!pb-12"
              >
                {featuredDresses.map((dress) => (
                  <SwiperSlide key={dress.id}>
                    <div className="group cursor-pointer" onClick={() => openProduct(dress)}>
                      <div className="relative aspect-[3/4] overflow-hidden mb-4 bg-white">
                        <img
                          src={dress.images[0]}
                          alt={dress.name}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                          loading="lazy"
                        />
                      </div>
                      <div className="text-center">
                        <h3 className="font-serif text-lg md:text-xl text-jc-charcoal">{dress.name}</h3>
                        <p className="text-jc-rose font-medium mt-1 text-sm">{dress.price}</p>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>

              <div className="mt-4 text-center md:hidden">
                <button onClick={() => navigateTo('dresses')} className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-jc-rose">
                  View All Dresses <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </section>

          <section className="py-16 md:py-24 bg-white border-y border-jc-rose/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-center">
                <div className="order-2 md:order-1">
                  <p className="text-jc-rose text-[10px] md:text-xs font-bold tracking-[0.3em] uppercase mb-4">The Bespoke Atelier</p>
                  <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl text-jc-charcoal mb-4 md:mb-6 leading-tight">
                    Commission something entirely your own.
                  </h2>
                  <p className="text-sm md:text-base text-jc-charcoal/60 font-light leading-relaxed mb-6 md:mb-8 max-w-md">
                    From first sketch to final fitting, we craft a dress that fits you in both style and silhouette. This is where Jaded goes beyond rental.
                  </p>
                  <a
                    href={WHATSAPP}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-jc-rose hover:text-[#C28F8F] transition-colors duration-300"
                  >
                    Enquire About Bespoke <ArrowRight size={14} />
                  </a>
                </div>
                <div className="order-1 md:order-2 aspect-[4/3] md:aspect-square overflow-hidden bg-jc-ivory">
                  <img
                    src={ATELIER_IMAGE}
                    alt="Bespoke atelier"
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </section>

          <section className="py-16 md:py-20 bg-jc-ivory">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-8 md:mb-10">
                <div>
                  <h2 className="font-serif text-xl sm:text-2xl md:text-3xl text-jc-charcoal mb-1">Arrive in Absolute Luxury</h2>
                  <p className="text-jc-charcoal/50 text-xs tracking-widest uppercase">The Jaded fleet</p>
                </div>
                <button
                  onClick={() => navigateTo('cars')}
                  className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-jc-rose hover:text-[#C28F8F] transition-colors duration-300 self-start md:self-auto"
                >
                  View the Fleet <ArrowRight size={14} />
                </button>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                {cars.slice(0, 2).map((car) => (
                  <div key={car.id} className="group bg-white border border-jc-rose/20 overflow-hidden hover:shadow-xl transition-all duration-500">
                    <div className="h-32 sm:h-44 overflow-hidden">
                      <img
                        src={car.images[0]}
                        alt={car.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        loading="lazy"
                      />
                    </div>
                    <div className="p-4 md:p-5">
                      <h3 className="font-serif text-sm sm:text-base md:text-lg text-jc-charcoal leading-tight">{car.name}</h3>
                      <p className="text-jc-rose font-medium text-xs sm:text-sm mt-1">{car.price}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="py-16 md:py-20 bg-white border-y border-jc-rose/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <div className="flex flex-col md:flex-row justify-between md:items-end gap-4 mb-8 md:mb-10">
                <div>
                  <h2 className="font-serif text-xl sm:text-2xl md:text-3xl text-jc-charcoal mb-1">A Glimpse of the Jaded World</h2>
                  <p className="text-jc-charcoal/50 text-xs tracking-widest uppercase">Real moments</p>
                </div>
                <button
                  onClick={() => navigateTo('gallery')}
                  className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-jc-rose hover:text-[#C28F8F] transition-colors duration-300 self-start md:self-auto"
                >
                  View Full Gallery <ArrowRight size={14} />
                </button>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-3">
                {galleryImages.slice(0, 4).map(({ image, name }, index) => (
                  <div key={index} className="aspect-square overflow-hidden bg-jc-ivory">
                    <img
                      src={image}
                      alt={name}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      )}
    </>
  )
}
``
