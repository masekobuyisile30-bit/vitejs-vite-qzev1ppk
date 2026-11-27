import { useState, useEffect } from 'react'
import { Menu, X, MessageCircle, Mail } from 'lucide-react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Thumbs } from 'swiper/modules'
import type { Swiper as SwiperType } from 'swiper'
import 'swiper/css/bundle'
import { dresses, type Dress } from './dresses'
import TiaraIcon from './TiaraIcon'
import HomeSection from './Home'
import DressesSection from './Dresses'
import WhyUsSection from './WhyUs'
import CarsSection from './Cars'
import GallerySection from './Gallery'
import ContactSection from './Contact'

const WHATSAPP = 'https://wa.me/27691453301'
const HERO_VIDEO = 'https://res.cloudinary.com/enizzbs6/video/upload/v1795411414/IMG_1473.mp4'
const POSTER_IMAGE = 'https://res.cloudinary.com/enizzbs6/video/upload/v1795411414/IMG_1473.jpg'
const ATELIER_IMAGE = 'https://res.cloudinary.com/enizzbs6/image/upload/v1795732704/IMG_1227.jpg'

function InstagramMark() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  )
}

type Page = 'home' | 'dresses' | 'cars' | 'why-us' | 'gallery' | 'contact'
type DressFilter = 'All' | 'Short' | 'Long' | 'Wedding'

export default function Jaded() {
  const [isLoading, setIsLoading] = useState(true)
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [currentPage, setCurrentPage] = useState<Page>('home')
  const [dressFilter, setDressFilter] = useState<DressFilter>('All')
  const [selectedDress, setSelectedDress] = useState<Dress | null>(null)
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperType | null>(null)

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 3500)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen || selectedDress ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen, selectedDress])

  const navigateTo = (page: Page, sectionId?: string, filter?: DressFilter) => {
    setCurrentPage(page)
    setMenuOpen(false)
    if (filter) setDressFilter(filter)

    setTimeout(() => {
      if (sectionId) {
        const el = document.getElementById(sectionId)
        if (el) {
          const navHeight = 80
          const y = el.getBoundingClientRect().top + window.pageYOffset - navHeight
          window.scrollTo({
            top: y,
            behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
          })
        }
      } else {
        window.scrollTo({
          top: 0,
          behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
        })
      }
    }, 150)
  }

  const openProduct = (dress: Dress) => {
    setSelectedDress(dress)
    setThumbsSwiper(null)
  }

  const filteredDresses = dresses.filter((dress) => dressFilter === 'All' || dress.length === dressFilter)
  const featuredDresses = [
    dresses.find((dress) => dress.length === 'Short'),
    dresses.find((dress) => dress.length === 'Long'),
    dresses.find((dress) => dress.length === 'Wedding'),
  ].filter(Boolean) as Dress[]

  if (isLoading) {
    return (
      <div className="min-h-screen bg-jc-ivory flex flex-col items-center justify-center cursor-pointer" onClick={() => setIsLoading(false)}>
        <div className="relative flex flex-col items-center w-full px-4">
          <div className="relative px-8 pb-8">
            <TiaraIcon className="w-12 h-6 md:w-16 md:h-8 text-jc-rose absolute left-8 sm:left-9 -top-5 md:-top-7 opacity-0 animate-[fadeIn_1s_ease-in_2s_forwards]" />
            <div className="overflow-hidden">
              <h1 className="font-cursive font-bold text-7xl sm:text-8xl md:text-9xl text-jc-rose tracking-wide animate-[slideIn_2s_ease-out_forwards]">
                Jaded
              </h1>
            </div>
          </div>
        </div>
        <style>{`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
          }
          @keyframes slideIn {
            0% { transform: translateY(100%); opacity: 0; }
            100% { transform: translateY(0); opacity: 1; }
          }
        `}</style>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-jc-ivory text-jc-charcoal font-sans selection:bg-jc-rose/30 selection:text-jc-charcoal overflow-x-hidden">
      <style>{`
        html { scroll-behavior: smooth; scroll-padding-top: 80px; -webkit-tap-highlight-color: transparent; }
        @media (prefers-reduced-motion: reduce) {
          html { scroll-behavior: auto; }
          *, *::before, *::after {
            scroll-behavior: auto !important;
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
        body { overscroll-behavior-y: none; }
        .video-fade-in { animation: fadeInVideo 2s ease-in-out forwards; }
        @keyframes fadeInVideo { from { opacity: 0; } to { opacity: 1; } }
        .smooth-scroll { -webkit-overflow-scrolling: touch; }
        .swiper-button-next, .swiper-button-prev {
          color: #C9A0A0 !important;
          width: 36px !important;
          height: 36px !important;
          transition: all 0.3s ease;
        }
        .swiper-button-next::after, .swiper-button-prev::after { font-size: 16px !important; font-weight: 700; }
        .swiper-button-next:hover, .swiper-button-prev:hover { transform: scale(1.1); }
        .swiper-pagination-bullet { background: #C9A0A0 !important; opacity: 0.4; transition: all 0.3s ease; }
        .swiper-pagination-bullet-active { background: #C9A0A0 !important; opacity: 1; width: 20px; border-radius: 6px; }
        .jc-thumbs .swiper-slide { opacity: 0.45; transition: opacity .25s; cursor: pointer; }
        .jc-thumbs .swiper-slide-thumb-active { opacity: 1; outline: 1.5px solid #C9A0A0; outline-offset: -1.5px; }
      `}</style>

      <nav className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || currentPage !== 'home'
          ? 'bg-jc-ivory/95 backdrop-blur-md border-b border-jc-rose/20 py-2 md:py-3 shadow-sm'
          : 'bg-transparent py-4 md:py-6'
      }`}>
        <div className="mx-auto max-w-7xl px-4 md:px-6 flex items-center justify-between">
          <button onClick={() => navigateTo('home')} className="relative flex flex-col items-center group shrink-0">
            <TiaraIcon className="w-8 h-4 md:w-10 md:h-5 text-jc-rose absolute left-1/2 -translate-x-1/2 -top-3 md:-top-4 transition-transform" />
            <span className="font-cursive text-3xl sm:text-4xl md:text-5xl text-jc-rose mt-2 tracking-wide">Jaded</span>
          </button>

          <div className={`hidden md:flex items-center gap-6 lg:gap-8 text-xs font-semibold tracking-[0.15em] uppercase transition-colors duration-500 ${
            scrolled || currentPage !== 'home' ? 'text-jc-charcoal' : 'text-white drop-shadow-md'
          }`}>
            <button onClick={() => navigateTo('home')} className="hover:text-jc-rose transition-colors duration-300 py-2">Home</button>

            <div className="relative group flex items-center">
              <button onClick={() => navigateTo('dresses')} className="hover:text-jc-rose transition-colors duration-300 flex items-center gap-1 py-2">
                Jaded Luxury Dresses
              </button>
              <div className="absolute top-full left-0 w-48 bg-white border border-jc-rose/20 shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 flex flex-col mt-1">
                <button onClick={() => navigateTo('dresses', undefined, 'Short')} className="px-6 py-4 text-left text-xs text-jc-charcoal hover:bg-jc-ivory hover:text-jc-rose transition-colors duration-300 border-b border-jc-rose/10">Short Dresses</button>
                <button onClick={() => navigateTo('dresses', undefined, 'Long')} className="px-6 py-4 text-left text-xs text-jc-charcoal hover:bg-jc-ivory hover:text-jc-rose transition-colors duration-300 border-b border-jc-rose/10">Long Dresses</button>
                <button onClick={() => navigateTo('dresses', undefined, 'Wedding')} className="px-6 py-4 text-left text-xs text-jc-charcoal hover:bg-jc-ivory hover:text-jc-rose transition-colors duration-300">Wedding Dresses</button>
              </div>
            </div>

            <button onClick={() => navigateTo('cars')} className="hover:text-jc-rose transition-colors duration-300 py-2">Jaded Car Rentals</button>
            <button onClick={() => navigateTo('gallery')} className={`hover:text-jc-rose transition-colors duration-300 py-2 ${currentPage === 'gallery' ? 'text-jc-rose' : ''}`}>Gallery</button>
            <button onClick={() => navigateTo('why-us')} className={`hover:text-jc-rose transition-colors duration-300 py-2 ${currentPage === 'why-us' ? 'text-jc-rose' : ''}`}>Why Us</button>
            <button onClick={() => navigateTo('contact')} className={`hover:text-jc-rose transition-colors duration-300 py-2 ${currentPage === 'contact' ? 'text-jc-rose' : ''}`}>Contact</button>
          </div>

          <a
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            className={`hidden md:inline-flex items-center gap-2 px-5 lg:px-6 py-2.5 rounded-full text-xs font-bold tracking-[0.15em] uppercase transition-all duration-500 shadow-lg ${
              scrolled || currentPage !== 'home'
                ? 'bg-jc-rose text-white hover:bg-[#C28F8F]'
                : 'bg-white text-jc-charcoal hover:bg-jc-rose hover:text-white'
            }`}
          >
            Book Fitting
          </a>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className={`md:hidden p-2 transition-colors duration-500 ${
              scrolled || currentPage !== 'home' ? 'text-jc-charcoal' : 'text-white drop-shadow-md'
            }`}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden fixed inset-0 top-[60px] bg-jc-ivory z-40 overflow-y-auto smooth-scroll transition-all duration-500">
            <div className="px-6 py-8 flex flex-col gap-6 min-h-full">
              <button onClick={() => navigateTo('home')} className="text-left text-sm font-semibold tracking-widest uppercase text-jc-charcoal/80 py-3 border-b border-jc-rose/10">Home</button>
              <div className="flex flex-col gap-2">
                <span className="text-left text-sm font-semibold tracking-widest uppercase text-jc-charcoal/80 py-2">Jaded Luxury Dresses</span>
                <button onClick={() => navigateTo('dresses', undefined, 'Short')} className="text-left text-xs font-medium tracking-widest uppercase text-jc-charcoal/60 pl-4 py-3 border-b border-jc-rose/10">Short Dresses</button>
                <button onClick={() => navigateTo('dresses', undefined, 'Long')} className="text-left text-xs font-medium tracking-widest uppercase text-jc-charcoal/60 pl-4 py-3 border-b border-jc-rose/10">Long Dresses</button>
                <button onClick={() => navigateTo('dresses', undefined, 'Wedding')} className="text-left text-xs font-medium tracking-widest uppercase text-jc-charcoal/60 pl-4 py-3 border-b border-jc-rose/10">Wedding Dresses</button>
              </div>
              <button onClick={() => navigateTo('cars')} className="text-left text-sm font-semibold tracking-widest uppercase text-jc-charcoal/80 py-3 border-b border-jc-rose/10">Jaded Car Rentals</button>
              <button onClick={() => navigateTo('gallery')} className="text-left text-sm font-semibold tracking-widest uppercase text-jc-charcoal/80 py-3 border-b border-jc-rose/10">Gallery</button>
              <button onClick={() => navigateTo('why-us')} className="text-left text-sm font-semibold tracking-widest uppercase text-jc-charcoal/80 py-3 border-b border-jc-rose/10">Why Us</button>
              <button onClick={() => navigateTo('contact')} className="text-left text-sm font-semibold tracking-widest uppercase text-jc-charcoal/80 py-3 border-b border-jc-rose/10">Contact</button>
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="mt-4 bg-jc-rose text-white px-6 py-4 rounded-full text-xs font-bold tracking-widest uppercase text-center shadow-lg">
                Book Fitting
              </a>
            </div>
          </div>
        )}
      </nav>

      <HomeSection
        currentPage={currentPage}
        featuredDresses={featuredDresses}
        openProduct={openProduct}
        navigateTo={navigateTo}
        WHATSAPP={WHATSAPP}
        HERO_VIDEO={HERO_VIDEO}
        POSTER_IMAGE={POSTER_IMAGE}
        ATELIER_IMAGE={ATELIER_IMAGE}
      />
      <DressesSection
        currentPage={currentPage}
        filteredDresses={filteredDresses}
        dressFilter={dressFilter}
        setDressFilter={setDressFilter}
        openProduct={openProduct}
      />
      <WhyUsSection currentPage={currentPage} navigateTo={navigateTo} />
      <CarsSection currentPage={currentPage} WHATSAPP={WHATSAPP} />
      <GallerySection currentPage={currentPage} />
      <ContactSection currentPage={currentPage} WHATSAPP={WHATSAPP} />

      {selectedDress && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-2 sm:p-4 bg-jc-charcoal/90 backdrop-blur-sm transition-opacity duration-300">
          <div className="bg-white w-full max-w-5xl max-h-[95vh] sm:max-h-[90vh] overflow-y-auto sm:overflow-hidden flex flex-col md:flex-row relative smooth-scroll animate-[fadeIn_0.3s_ease-out]">
            <button onClick={() => setSelectedDress(null)} className="absolute top-3 right-3 z-10 p-2 bg-white/90 rounded-full hover:bg-white text-jc-charcoal shadow-md transition-colors duration-300">
              <X size={22} />
            </button>

            <div className="w-full md:w-3/5 bg-jc-ivory p-4 sm:p-6 md:p-8 flex flex-col justify-center">
              <Swiper
                modules={[Navigation, Thumbs]}
                navigation
                thumbs={{ swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null }}
                spaceBetween={8}
                className="w-full aspect-[3/4] md:aspect-[4/5]"
              >
                {selectedDress.images.map((image, index) => (
                  <SwiperSlide key={index}>
                    <div className="w-full h-full flex items-center justify-center">
                      <img src={image} alt={`${selectedDress.name} ${index + 1}`} className="w-full h-full object-contain" />
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>

              <Swiper
                onSwiper={setThumbsSwiper}
                modules={[Thumbs]}
                spaceBetween={8}
                slidesPerView={6}
                watchSlidesProgress
                className="jc-thumbs mt-3 w-full"
              >
                {selectedDress.images.map((image, index) => (
                  <SwiperSlide key={index}>
                    <div className="aspect-square overflow-hidden bg-white">
                      <img src={image} alt={`thumb ${index + 1}`} className="w-full h-full object-cover" />
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>

            <div className="w-full md:w-2/5 p-6 sm:p-8 md:p-12 flex flex-col justify-center bg-jc-ivory">
              <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl text-jc-charcoal mb-2">{selectedDress.name}</h2>
              <p className="text-xl sm:text-2xl text-jc-rose font-medium mb-4 md:mb-6">{selectedDress.price}</p>
              {selectedDress.style && <p className="text-xs tracking-widest uppercase text-jc-charcoal/50 mb-3">{selectedDress.style}</p>}
              <p className="text-sm text-jc-charcoal/70 leading-relaxed mb-6 md:mb-8">{selectedDress.desc}</p>
              <div className="mb-6 md:mb-8">
                <p className="text-xs font-bold tracking-widest uppercase text-jc-charcoal mb-3">Available Sizes</p>
                <div className="flex flex-wrap gap-2">
                  {selectedDress.sizes.map((size) => (
                    <div key={size} className="px-3 h-10 border border-jc-charcoal/20 flex items-center justify-center text-sm text-jc-charcoal">
                      {size}
                    </div>
                  ))}
                </div>
              </div>
              <a
                href={`${WHATSAPP}?text=${encodeURIComponent(`Hi Jaded, I'm interested in renting ${selectedDress.name}.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-jc-rose text-white py-3.5 md:py-4 rounded-full text-xs font-bold tracking-widest uppercase hover:bg-[#C28F8F] transition-all duration-300 shadow-lg flex items-center justify-center gap-2"
              >
                Book This Look <MessageCircle size={16} />
              </a>
            </div>
          </div>
        </div>
      )}

      <footer id="contact-section" className="bg-jc-charcoal text-jc-ivory py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row justify-between items-center gap-6 md:gap-8">
          <div className="text-center md:text-left">
            <span className="font-cursive text-3xl md:text-4xl text-jc-rose">Jaded</span>
            <p className="text-xs text-jc-ivory/50 mt-2 tracking-widest uppercase">Luxury rentals and custom-made dresses</p>
          </div>
          <div className="flex gap-6">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-jc-ivory/70 hover:text-jc-rose transition-colors duration-300 p-1">
              <InstagramMark />
            </a>
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="text-jc-ivory/70 hover:text-jc-rose transition-colors duration-300 p-1">
              <MessageCircle size={20} />
            </a>
            <a href="mailto:info@jadedcouture.com" className="text-jc-ivory/70 hover:text-jc-rose transition-colors duration-300 p-1">
              <Mail size={20} />
            </a>
          </div>
          <div className="text-sm text-jc-ivory/50 text-center md:text-right flex flex-col gap-1">
            <p>© 2026 Jaded. All rights reserved.</p>
            <p>
              Website by <a href="https://dovlix.com" target="_blank" rel="noopener noreferrer" className="font-semibold text-jc-rose hover:text-white transition-colors duration-300">Dovlix</a>
            </p>
          </div>
        </div>
      </footer>

      <div className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-50">
        <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-2 md:gap-3 bg-jc-rose text-white pl-5 pr-3 md:pl-6 md:pr-4 py-2.5 md:py-3 rounded-full shadow-2xl hover:bg-[#C28F8F] hover:scale-105 transition-all duration-300">
          <span className="text-[11px] md:text-xs font-bold tracking-widest uppercase">Book Fitting</span>
          <div className="w-7 h-7 md:w-8 md:h-8 bg-white/20 rounded-full flex items-center justify-center">
            <MessageCircle size={14} />
          </div>
        </a>
      </div>
    </div>
  )
}