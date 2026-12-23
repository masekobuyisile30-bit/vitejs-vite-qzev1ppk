import { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { ArrowRight, Menu, X, Star, MessageCircle, Mail, ChevronRight, ChevronLeft, Scissors, ShieldCheck, Heart, Gem, Phone, Send, Sparkles } from 'lucide-react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Thumbs, Autoplay } from 'swiper/modules'
import type { Swiper as SwiperType } from 'swiper'
import 'swiper/css/bundle'

const WHATSAPP = 'https://wa.me/27758049136'
const HERO_VIDEO = 'https://res.cloudinary.com/enizzbs6/video/upload/v1795411414/IMG_1473.mp4'
const POSTER_IMAGE = 'https://res.cloudinary.com/enizzbs6/video/upload/v1795411414/IMG_1473.jpg' 
const ATELIER_IMAGE = 'https://res.cloudinary.com/enizzbs6/image/upload/v1795732704/IMG_1227.jpg'
const MAKEUP_IMAGES = [
  'https://res.cloudinary.com/enizzbs6/image/upload/v1797344330/b9739385-e939-48b2-8528-67047be68eaf.jpg',
  'https://res.cloudinary.com/enizzbs6/image/upload/v1797344330/cde2c52e-0305-4905-9467-4e031d9cc545.jpg',
]
const MAKEUP_SERVICES = [
  { name: 'Studio Call', price: 'R1,500', desc: 'Visit us at the studio for a tailored glam session.' },
  { name: 'House Call', price: 'R2,000', desc: 'We come to your home, hotel, or venue.' },
  { name: 'Bridal', price: 'R3,000', desc: 'Full bridal makeup designed for your big day.' },
  { name: 'Trial Fee', price: 'R1,500', desc: 'Optional pre-event trial to perfect your look.' },
]
const MAKEUP_FROM_PRICE = 'From R1,500'
const PORSCHE_911_IMAGES = [
  'https://res.cloudinary.com/enizzbs6/image/upload/v1795721096/8e1f494a-86e0-465c-a6d1-f261d706cedd.jpg',
  'https://res.cloudinary.com/enizzbs6/image/upload/v1795721083/e3e4891f-62c1-4a32-a662-5ab06c7b36ae.jpg',
]
const PORSCHE_CAYENNE_IMAGES = [
  'https://res.cloudinary.com/enizzbs6/image/upload/v1795721208/679c0b5c-b7bd-4802-89c4-bedb027c8ad9.jpg',
  'https://res.cloudinary.com/enizzbs6/image/upload/v1795721204/d0929c0c-3a94-422b-8d91-6c919eeaed60.jpg',
  'https://res.cloudinary.com/enizzbs6/image/upload/v1795721202/d0c11273-cd41-494b-8f4f-8a05945045f2.jpg',
]

const TiaraIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 50" className={className} fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M10 40 L20 15 L35 30 L50 5 L65 30 L80 15 L90 40 Z" strokeLinejoin="round" />
    <circle cx="20" cy="15" r="2" fill="currentColor" />
    <circle cx="50" cy="5" r="2" fill="currentColor" />
    <circle cx="80" cy="15" r="2" fill="currentColor" />
    <path d="M5 40 Q50 50 95 40" strokeLinecap="round" />
  </svg>
)

const InstagramMark = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" className="shrink-0">
    <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.8" />
    <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
    <circle cx="18" cy="6" r="1" fill="currentColor" />
  </svg>
)

/* ------------------------------------------------------------------ */
/*  THE DRESSES - All Cloudinary links wired up!                       */
/* ------------------------------------------------------------------ */
type DressSeed = {
  slug: string
  name: string
  price: string
  length: 'Short' | 'Long' | 'Wedding'
  sizes: string[]
  style?: string
  desc?: string
  images: string[] 
  glow?: string
}

const dressSeeds: DressSeed[] = [
  { slug: 'jaded-monroe', name: 'Jaded Monroe', price: 'R2,600', length: 'Short', sizes: ['M', 'L'], images: ['https://res.cloudinary.com/enizzbs6/image/upload/v1796464831/fb26a2ef-4ab8-4824-908b-9bbeadb6b6b4.jpg', 'https://res.cloudinary.com/enizzbs6/image/upload/v1796464831/e8705f6d-e0de-4ff0-8b0b-d8f688388252.jpg'] },
  { slug: 'baby-belle', name: 'Baby Belle', price: 'R2,600', length: 'Short', sizes: ['S', 'M'], images: ['https://res.cloudinary.com/enizzbs6/image/upload/v1795715544/IMG_3723.jpg'] },
  { slug: 'jadera', name: 'Jadèra', price: 'R16,000', length: 'Wedding', sizes: ['S', 'M', 'L'], images: ['https://res.cloudinary.com/enizzbs6/image/upload/v1795719531/IMG_3704.jpg', 'https://res.cloudinary.com/enizzbs6/image/upload/v1795719512/f88432f5-33c2-4743-b999-4f34e7d285dd.jpg', 'https://res.cloudinary.com/enizzbs6/image/upload/v1795719522/IMG_3706.jpg'] },
  { slug: 'aurelia', name: 'Aurelia', price: 'R4,500', length: 'Long', sizes: ['S', 'M'], images: ['https://res.cloudinary.com/enizzbs6/image/upload/v1795715318/c78fac4a-7451-4b55-969f-f0c3a6cabda7.jpg', 'https://res.cloudinary.com/enizzbs6/image/upload/v1795713660/7853e1dd-2c99-491a-933b-4564306cbebb.jpg', 'https://res.cloudinary.com/enizzbs6/image/upload/v1795713893/4aabb06a-a608-400c-92f7-f18a3f42c2b6.jpg'] },
  { slug: 'bella-elan', name: 'Bella Èlan', price: 'R6,000', length: 'Long', sizes: ['XS', 'S'], images: ['https://res.cloudinary.com/enizzbs6/image/upload/v1795715766/IMG_3719.jpg'] },
  { slug: 'black-swan', name: 'Black Swan', price: 'R4,500', length: 'Long', sizes: ['M'], images: ['https://res.cloudinary.com/enizzbs6/image/upload/v1795715929/eacce957-78e8-480c-a76e-201f0f3a974e.jpg', 'https://res.cloudinary.com/enizzbs6/image/upload/v1795715927/c4038ad4-22be-4513-871f-272039f7aed4.jpg'] },
  { slug: 'crystale', name: 'Crystale', price: 'R5,000', length: 'Long', sizes: ['M', 'L'], images: ['https://res.cloudinary.com/enizzbs6/image/upload/v1795717237/IMG_3703.jpg', 'https://res.cloudinary.com/enizzbs6/image/upload/v1795716420/IMG_3701.jpg'] },
  { slug: 'jade-aurora', name: 'Jadè Aurora', price: 'R3,000', length: 'Long', sizes: ['S'], images: ['https://res.cloudinary.com/enizzbs6/image/upload/v1795717559/IMG_3698.jpg'] },
  { slug: 'jade-diamante', name: 'Jade Diamantê', price: 'R5,000', length: 'Long', sizes: ['XS'], images: ['https://res.cloudinary.com/enizzbs6/image/upload/v1796464830/cbd2797d-546e-4e7b-bb48-e8c24c356c3b.jpg', 'https://res.cloudinary.com/enizzbs6/image/upload/v1796464830/0f06cd54-15f6-4533-90d4-6650865e16bb.jpg'] },
  { slug: 'jade-eclipse', name: 'Jadè Eclipse', price: 'R4,000', length: 'Long', sizes: ['S', 'M'], images: ['https://res.cloudinary.com/enizzbs6/image/upload/v1795717790/476529c6-f964-4d1a-b12a-f4fa68c0c1cd.jpg'] },
  { slug: 'jade-elysee', name: 'Jadè Elysèe', price: 'R4,800', length: 'Long', sizes: ['M'], images: ['https://res.cloudinary.com/enizzbs6/image/upload/v1795717959/1ecdf012-8253-4029-ab7e-394cf415a8f0.jpg'] },
  { slug: 'jade-luxe', name: 'Jadè Luxe', price: 'R5,000', length: 'Long', sizes: ['XS', 'S'], images: ['https://res.cloudinary.com/enizzbs6/image/upload/v1795718579/IMG_3708.jpg', 'https://res.cloudinary.com/enizzbs6/image/upload/v1795718636/IMG_1202.jpg'] },
  { slug: 'jade-orel ia', name: 'Jade Orélia', price: 'R6,000', length: 'Long', sizes: ['M', 'L'], images: ['https://res.cloudinary.com/enizzbs6/image/upload/v1798002418/87c462c0-e6d4-4b09-bdf2-095d365219f4.jpg', 'https://res.cloudinary.com/enizzbs6/image/upload/v1798002426/58431364-aa66-4699-8502-d21a24e5d254.jpg', 'https://res.cloudinary.com/enizzbs6/image/upload/v1798002448/74dbf26f-8541-421f-83ec-199ca69fd446.jpg'] },
  { slug: 'jade-privee', name: 'Jadè Privèe', price: 'R6,000', length: 'Long', sizes: ['S', 'M', 'L'], images: ['https://res.cloudinary.com/enizzbs6/image/upload/v1795718893/c5c2da68-b896-4230-af1f-63a95c175b95.jpg', 'https://res.cloudinary.com/enizzbs6/image/upload/v1795788788/86d498f3-df4c-4bca-b48d-1cb3257ed942.jpg'] },
  { slug: 'jade-sienna', name: 'Jadè Sienna', price: 'R5,000', length: 'Long', sizes: ['L'], images: ['https://res.cloudinary.com/enizzbs6/image/upload/v1795719157/8990394a-68ea-4901-b7db-0489bfd38f59.jpg', 'https://res.cloudinary.com/enizzbs6/image/upload/v1795719132/6fc56ce3-859b-4771-a48d-f4b55e8a85c6.jpg', 'https://res.cloudinary.com/enizzbs6/image/upload/v1795719197/73a46c13-a16a-478a-afc3-e37fd8ea2c38.jpg'] },
  { slug: 'jade-solange', name: 'Jadè Solange', price: 'R4,000', length: 'Long', sizes: ['XS'], style: 'Gold dress, off-shoulder train', images: ['https://res.cloudinary.com/enizzbs6/image/upload/v1795720495/b785fdaf-38e8-4ffc-ba91-ab272ba94fb2.jpg', 'https://res.cloudinary.com/enizzbs6/image/upload/v1795720472/6580230a-8b0b-4012-80f6-206a73f4d63d.jpg'] },
  { slug: 'jaded-obsession', name: 'Jaded Obsession', price: 'R4,500', length: 'Long', sizes: ['L', 'XL'], images: ['https://res.cloudinary.com/enizzbs6/image/upload/v1795719321/f0215299-f85b-4b0b-9e2c-9a346d00ab80.jpg', 'https://res.cloudinary.com/enizzbs6/image/upload/v1795719335/02acf4b8-5574-4000-afad-f4c8898b84fc.jpg'] },
  { slug: 'jaderesa', name: 'Jadèresa', price: 'R6,000', length: 'Long', sizes: ['S', 'M'], images: ['https://res.cloudinary.com/enizzbs6/image/upload/v1795719621/1889dc9b-e1d3-4293-adea-ccf81c6a4bc4.jpg', 'https://res.cloudinary.com/enizzbs6/image/upload/v1795719612/a424431d-d5fc-4f90-97b7-b150596b5960.jpg'] },
  { slug: 'la-maison-de-jade', name: 'La Maison de Jadè', price: 'R5,000', length: 'Long', sizes: ['XS'], images: ['https://res.cloudinary.com/enizzbs6/image/upload/v1795719791/b3070092-902e-4229-87c0-a0df190c9ad8.jpg', 'https://res.cloudinary.com/enizzbs6/image/upload/v1795719780/ef554fbe-60e0-4041-93da-3976a1f0f3a0.jpg', 'https://res.cloudinary.com/enizzbs6/image/upload/v1795719770/e5b88b26-7f54-499e-9798-ea37a085dc2d.jpg'] },
  { slug: 'luna-bleu', name: 'Luna Bleu', price: 'R5,000', length: 'Long', sizes: ['S', 'M'], images: ['https://res.cloudinary.com/enizzbs6/image/upload/v1795719870/IMG_3722.jpg'] },
  { slug: 'maison-jade', name: 'Maison Jadè', price: 'R4,000', length: 'Long', sizes: ['S'], images: ['https://res.cloudinary.com/enizzbs6/image/upload/v1796464830/6064f269-de86-4268-a5c6-b55e0d4fdabc.jpg', 'https://res.cloudinary.com/enizzbs6/image/upload/v1796464831/7aabaf38-cbf0-43b2-a2fd-3bec8163ff12.jpg'] },
  { slug: 'princess-diana', name: 'Princess Diana', price: 'R3,000', length: 'Long', sizes: ['S'], style: 'Green dress', images: ['https://res.cloudinary.com/enizzbs6/image/upload/v1796544106/2c9c48cf-d4a7-4924-8832-8f4d857f4f5c.jpg', 'https://res.cloudinary.com/enizzbs6/image/upload/v1796544106/7d2c18ae-6f7d-4db6-bf36-778096c9c6f9.jpg'] },
  { slug: 'princess-valentina', name: 'Princess Valentina', price: 'R4,000', length: 'Long', sizes: ['S', 'M'], images: ['https://res.cloudinary.com/enizzbs6/image/upload/v1795720323/IMG_3650.jpg', 'https://res.cloudinary.com/enizzbs6/image/upload/v1795720322/IMG_3649.jpg'] },
  { slug: 'royal-swan', name: 'Royal Swan', price: 'R5,000', length: 'Long', sizes: ['XS', 'S'], images: ['https://res.cloudinary.com/enizzbs6/image/upload/v1795712339/IMG_3652.jpg', 'https://res.cloudinary.com/enizzbs6/image/upload/v1795712106/IMG_3651.jpg', 'https://res.cloudinary.com/enizzbs6/image/upload/v1795712073/1887cbaa-5d78-44ae-ada7-c3464762176e.jpg'] },
  { slug: 'scarlett-white', name: 'Scarlett White', price: 'R4,000', length: 'Long', sizes: ['M'], images: ['https://res.cloudinary.com/enizzbs6/image/upload/v1795710709/709232f1-c146-4f95-8242-a016ceb60d54.jpg', 'https://res.cloudinary.com/enizzbs6/image/upload/v1795710697/7fa9b239-d759-4c06-87b7-add932c0055b.jpg'] },
  { slug: 'velvet-amour', name: 'Velvet Amour', price: 'R4,500', length: 'Long', sizes: ['M'], images: ['https://res.cloudinary.com/enizzbs6/image/upload/v1795710399/IMG_3700.jpg'] },
  { slug: 'vivienna', name: 'Vivienna', price: 'R3,000', length: 'Long', sizes: ['M'], images: ['https://res.cloudinary.com/enizzbs6/image/upload/v1795720650/b32be5f7-6683-49d1-afb8-d174d35fdede.jpg'] },
  { slug: 'scarlett-empress', name: 'Scarlett Empress', price: 'R5,000', length: 'Long', sizes: ['S', 'M'], images: ['https://res.cloudinary.com/enizzbs6/image/upload/v1796464830/ab322714-1045-4eb3-ae8a-9f81e9621f2e.jpg', 'https://res.cloudinary.com/enizzbs6/image/upload/v1796464829/59a9b1a8-6534-4848-a405-0252572e01bf.jpg'] },
]

const DEFAULT_DESC = 'A beautiful silhouette crafted for an unforgettable moment.'
const DEFAULT_GLOWS = ['shadow-[#FDE8E9]/60', 'shadow-[#F3E8FF]/60', 'shadow-jc-rose/50']

const buildDress = (seed: DressSeed, index: number) => {
  return {
    id: index + 1,
    slug: seed.slug,
    name: seed.name,
    price: seed.price,
    style: seed.style ?? '',
    length: seed.length,
    sizes: seed.sizes,
    desc: seed.desc ?? DEFAULT_DESC,
    glow: seed.glow ?? DEFAULT_GLOWS[index % DEFAULT_GLOWS.length],
    images: seed.images,
  }
}

const dresses = dressSeeds.map(buildDress)
type Dress = (typeof dresses)[number]

const cars = [
  { id: 1, name: 'Porsche 911 Carrera', price: 'R5,000/day', desc: 'Experience pure driving excellence. An unforgettable entrance guaranteed.', images: PORSCHE_911_IMAGES },
  { id: 2, name: 'Porsche Cayenne', price: 'R5,000/day', desc: 'Luxury meets power. The perfect SUV for a grand arrival.', images: PORSCHE_CAYENNE_IMAGES },
]

const excludedGalleryDressSlugs = new Set(['vivienna', 'vivienne', 'baby-belle', 'crystale', 'jaded-obsession', 'luna-bleu', 'princess-diana', 'maison-jade', 'velvet-amour', 'jadera'])
const galleryImages = dressSeeds
  .filter((dress) => !excludedGalleryDressSlugs.has(dress.slug))
  .map((dress) => ({ name: dress.name, image: dress.images[0] }))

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
        <img key={image} src={image} alt={`${name} photograph ${index + 1}`} className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${index === activeIndex ? 'opacity-100' : 'opacity-0'}`} loading={index === 0 ? 'eager' : 'lazy'} />
      ))}
      {images.length > 1 && <>
        <button type="button" onClick={() => go(-1)} aria-label={`Previous ${name} photo`} className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/85 p-2 text-jc-charcoal shadow hover:bg-white"><ChevronLeft size={20} /></button>
        <button type="button" onClick={() => go(1)} aria-label={`Next ${name} photo`} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/85 p-2 text-jc-charcoal shadow hover:bg-white"><ChevronRight size={20} /></button>
        <div className="absolute bottom-3 inset-x-0 flex justify-center gap-2" aria-label={`${name} photo pagination`}>
          {images.map((_, index) => <button key={index} type="button" onClick={() => setActiveIndex(index)} aria-label={`Show photo ${index + 1}`} aria-current={index === activeIndex} className={`h-2 rounded-full transition-all ${index === activeIndex ? 'w-5 bg-jc-rose' : 'w-2 bg-white/80'}`} />)}
        </div>
      </>}
    </div>
  )
}

type Page = 'home' | 'dresses' | 'cars' | 'why-us' | 'gallery' | 'contact' | 'makeup'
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
    if (!selectedDress) return
    const previousBodyOverflow = document.body.style.overflow
    const previousHtmlOverflow = document.documentElement.style.overflow
    document.body.style.overflow = 'hidden'
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousBodyOverflow
      document.documentElement.style.overflow = previousHtmlOverflow
    }
  }, [selectedDress])

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        setSelectedDress(null)
      }
    }
    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [])

  useEffect(() => {
    const closeMenuOnDesktop = () => {
      if (window.innerWidth >= 768) setMenuOpen(false)
    }
    window.addEventListener('resize', closeMenuOnDesktop, { passive: true })
    return () => window.removeEventListener('resize', closeMenuOnDesktop)
  }, [])

  const navigateTo = (page: Page, sectionId?: string, filter?: DressFilter) => {
    setCurrentPage(page)
    setMenuOpen(false)
    if (filter) setDressFilter(filter)

    if (!sectionId) {
      window.scrollTo({ top: 0, behavior: 'instant' })
      return
    }

    window.requestAnimationFrame(() => window.requestAnimationFrame(() => {
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (sectionId) {
        const el = document.getElementById(sectionId)
        if (el) {
          const navHeight = 80
          const y = el.getBoundingClientRect().top + window.pageYOffset - navHeight
          window.scrollTo({ top: y, behavior: reduceMotion ? 'instant' : 'smooth' })
        } else {
          window.scrollTo({ top: 0, behavior: 'instant' })
        }
      }
    }))
  }

  const openProduct = (dress: Dress) => {
    setSelectedDress(dress)
    setThumbsSwiper(null)
  }

  const filteredDresses = dresses.filter(d => dressFilter === 'All' || d.length === dressFilter)
  const featuredDresses = [dresses.find(d => d.length === 'Short'), dresses.find(d => d.length === 'Long'), dresses.find(d => d.length === 'Wedding')].filter(Boolean) as Dress[]

  if (isLoading) {
    return (
      <div className="min-h-screen bg-jc-ivory flex flex-col items-center justify-center cursor-pointer" onClick={() => setIsLoading(false)}>
        <div className="relative flex items-center justify-center pt-10 pb-8" style={{ width: 'min(88vw, 560px)' }}>
          <TiaraIcon className="preloader-tiara absolute left-[36%] top-[18%] w-[10%] h-auto -rotate-[8deg] text-jc-rose opacity-0 animate-[fadeIn_0.45s_ease-out_1.5s_forwards]" />
          <svg role="img" aria-label="Jaded" viewBox="0 0 600 180" className="block w-full overflow-visible">
            <text x="50%" y="135" textAnchor="middle" className="preloader-writing" style={{ fontFamily: 'Tangerine, cursive', fontSize: 140, fontWeight: 400 }}>
              Jaded
            </text>
          </svg>
        </div>
        <style>{`
          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }
          @keyframes writeWord {
            0% { stroke-dashoffset: 3200; fill: transparent; }
            84% { fill: transparent; }
            100% { stroke-dashoffset: 0; fill: #C9A0A0; }
          }
          .preloader-writing {
            fill: transparent;
            stroke: #C9A0A0;
            stroke-width: 0.8;
            stroke-linecap: round;
            stroke-linejoin: round;
            stroke-dasharray: 3200;
            stroke-dashoffset: 3200;
            animation: writeWord 2.35s cubic-bezier(0.45, 0, 0.25, 1) forwards;
          }
          @media (prefers-reduced-motion: reduce) {
            .preloader-writing { animation: none; stroke: none; fill: #C9A0A0; }
            .preloader-tiara { animation: none !important; opacity: 1 !important; }
          }
        `}</style>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-jc-ivory text-jc-charcoal font-sans selection:bg-jc-rose/30 selection:text-jc-charcoal overflow-x-hidden">
      
      <style>{`
        html { scroll-behavior: smooth; scroll-padding-top: 80px; -webkit-tap-highlight-color: transparent; }
        @media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } *, *::before, *::after { scroll-behavior: auto !important; animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; } }
        body { overscroll-behavior-y: none; }
        .video-fade-in { animation: fadeInVideo 2s ease-in-out forwards; }
        @keyframes fadeInVideo { from { opacity: 0; } to { opacity: 1; } }
        .smooth-scroll { -webkit-overflow-scrolling: touch; }
        .swiper-button-next, .swiper-button-prev { color: #C9A0A0 !important; width: 36px !important; height: 36px !important; transition: all 0.3s ease; }
        .swiper-button-next::after, .swiper-button-prev::after { font-size: 16px !important; font-weight: 700; }
        .swiper-button-next:hover, .swiper-button-prev:hover { transform: scale(1.1); }
        .swiper-pagination-bullet { background: #C9A0A0 !important; opacity: 0.4; transition: all 0.3s ease; }
        .swiper-pagination-bullet-active { background: #C9A0A0 !important; opacity: 1; width: 20px; border-radius: 6px; }
        .jc-thumbs .swiper-slide { opacity: 0.45; transition: opacity .25s; cursor: pointer; }
        .jc-thumbs .swiper-slide-thumb-active { opacity: 1; outline: 1.5px solid #C9A0A0; outline-offset: -1.5px; }
      `}</style>

      {/* NAVBAR */}
      <nav className={`fixed inset-x-0 top-0 z-[100] transition-all duration-300 ${menuOpen || scrolled || currentPage !== 'home' ? 'bg-jc-ivory/95 backdrop-blur-md border-b border-jc-rose/20 py-2 md:py-3 shadow-sm' : 'bg-transparent py-4 md:py-6'}`}>
        <div className="mx-auto max-w-7xl px-4 md:px-6 flex items-center justify-between">
          
          <button onClick={() => navigateTo('home')} className="relative flex flex-col items-center group shrink-0">
            <TiaraIcon className="w-8 h-4 md:w-10 md:h-5 text-jc-rose absolute left-1/2 -translate-x-1/2 -top-3 md:-top-4 transition-transform" />
            <span className="font-cursive text-3xl sm:text-4xl md:text-5xl text-jc-rose mt-2 tracking-wide">Jaded</span>
          </button>

          <div className={`hidden md:flex items-center gap-5 lg:gap-7 text-xs font-semibold tracking-[0.15em] uppercase transition-colors duration-500 ${scrolled || currentPage !== 'home' ? 'text-jc-charcoal' : 'text-white drop-shadow-md'}`}>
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

            <button onClick={() => navigateTo('makeup')} className={`hover:text-jc-rose transition-colors duration-300 py-2 ${currentPage === 'makeup' ? 'text-jc-rose' : ''}`}>Makeup</button>
            <button onClick={() => navigateTo('cars')} className="hover:text-jc-rose transition-colors duration-300 py-2">Jaded Car Rentals</button>
            <button onClick={() => navigateTo('gallery')} className={`hover:text-jc-rose transition-colors duration-300 py-2 ${currentPage === 'gallery' ? 'text-jc-rose' : ''}`}>Gallery</button>
            <button onClick={() => navigateTo('why-us')} className={`hover:text-jc-rose transition-colors duration-300 py-2 ${currentPage === 'why-us' ? 'text-jc-rose' : ''}`}>Why Us</button>
            <button onClick={() => navigateTo('contact')} className={`hover:text-jc-rose transition-colors duration-300 py-2 ${currentPage === 'contact' ? 'text-jc-rose' : ''}`}>Contact</button>
          </div>

          <a href={WHATSAPP} target="_blank" rel="noopener noreferrer"
            className={`hidden md:inline-flex items-center gap-2 px-5 lg:px-6 py-2.5 rounded-full text-xs font-bold tracking-[0.15em] uppercase transition-all duration-500 shadow-lg ${
              scrolled || currentPage !== 'home'
                ? 'bg-jc-rose text-white hover:bg-[#C28F8F]'
                : 'bg-white text-jc-charcoal hover:bg-jc-rose hover:text-white'
            }`}>
            Book Fitting
          </a>

          <button type="button" onClick={() => setMenuOpen((open) => !open)}
            className={`relative z-[110] md:hidden flex min-h-11 min-w-11 items-center justify-center rounded-full p-2 transition-colors duration-300 ${scrolled || currentPage !== 'home' || menuOpen ? 'text-jc-charcoal' : 'text-white drop-shadow-md'}`}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation">
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div id="mobile-navigation" style={{ paddingTop: 'calc(5rem + env(safe-area-inset-top))', paddingBottom: 'calc(1.5rem + env(safe-area-inset-bottom))' }} className="md:hidden fixed inset-0 z-[90] min-h-[100dvh] overflow-y-auto overscroll-contain bg-jc-ivory pt-20 pb-6 smooth-scroll">
          <div className="px-6 py-5 flex flex-col gap-5">
            <button type="button" onClick={() => navigateTo('home')} className="text-left text-sm font-semibold tracking-widest uppercase text-jc-charcoal/80 py-3 border-b border-jc-rose/10">Home</button>
            <div className="flex flex-col gap-2">
              <button type="button" onClick={() => navigateTo('dresses')} className="text-left text-sm font-semibold tracking-widest uppercase text-jc-charcoal/80 py-2">Jaded Luxury Dresses</button>
              <button type="button" onClick={() => navigateTo('dresses', undefined, 'Short')} className="text-left text-xs font-medium tracking-widest uppercase text-jc-charcoal/60 pl-4 py-3 border-b border-jc-rose/10">Short Dresses</button>
              <button type="button" onClick={() => navigateTo('dresses', undefined, 'Long')} className="text-left text-xs font-medium tracking-widest uppercase text-jc-charcoal/60 pl-4 py-3 border-b border-jc-rose/10">Long Dresses</button>
              <button type="button" onClick={() => navigateTo('dresses', undefined, 'Wedding')} className="text-left text-xs font-medium tracking-widest uppercase text-jc-charcoal/60 pl-4 py-3 border-b border-jc-rose/10">Wedding Dresses</button>
            </div>
            <button type="button" onClick={() => navigateTo('makeup')} className="text-left text-sm font-semibold tracking-widest uppercase text-jc-charcoal/80 py-3 border-b border-jc-rose/10">Makeup</button>
            <button type="button" onClick={() => navigateTo('cars')} className="text-left text-sm font-semibold tracking-widest uppercase text-jc-charcoal/80 py-3 border-b border-jc-rose/10">Jaded Car Rentals</button>
            <button type="button" onClick={() => navigateTo('gallery')} className="text-left text-sm font-semibold tracking-widest uppercase text-jc-charcoal/80 py-3 border-b border-jc-rose/10">Gallery</button>
            <button type="button" onClick={() => navigateTo('why-us')} className="text-left text-sm font-semibold tracking-widest uppercase text-jc-charcoal/80 py-3 border-b border-jc-rose/10">Why Us</button>
            <button type="button" onClick={() => navigateTo('contact')} className="text-left text-sm font-semibold tracking-widest uppercase text-jc-charcoal/80 py-3 border-b border-jc-rose/10">Contact</button>
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="mt-2 bg-jc-rose text-white px-6 py-4 rounded-full text-xs font-bold tracking-widest uppercase text-center shadow-lg">
              Book Fitting
            </a>
          </div>
        </div>
      )}

      {/* --- HOME --- */}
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
                  WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 5%, black 95%, transparent 100%)'
                }}
              />

              <div className="absolute inset-0 bg-[#1C1512]/15 z-10" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#1C1512]/60 via-[#1C1512]/25 to-transparent md:from-[#1C1512]/55 md:via-[#1C1512]/20 z-10" />
              <div
                className="absolute inset-0 pointer-events-none z-10"
                style={{
                  background:
                    'radial-gradient(ellipse 55% 70% at 22% 55%, rgba(28,21,18,0.45) 0%, rgba(28,21,18,0.15) 45%, transparent 75%)',
                }}
              />
              <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#1C1512]/40 to-transparent z-10" />
            </div>

            <div className="relative z-20 w-full max-w-7xl px-4 sm:px-6 pt-24 md:pt-20">
              <div className="max-w-lg">
                <div className="inline-flex items-center gap-2 mb-4 md:mb-6">
                  <Star size={12} className="text-[#FFB3C1] md:w-3.5 md:h-3.5" />
                  <span className="text-[9px] md:text-[10px] font-bold tracking-[0.25em] md:tracking-[0.3em] uppercase text-[#FFB3C1] drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)]">Luxury rentals and custom-made dresses</span>
                </div>
                <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-serif text-white leading-[0.95] mb-4 md:mb-6 drop-shadow-[0_2px_12px_rgba(0,0,0,0.7)]">
                  Rent Elegance. <br/> Rent <span className="text-[#FFB3C1] drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)]">Jaded.</span>
                </h1>
                <p className="text-sm sm:text-base md:text-lg text-white/90 mb-8 md:mb-10 font-light tracking-wide drop-shadow-[0_1px_6px_rgba(0,0,0,0.75)] max-w-md">
                  Step into a world of elegance. Rent luxury designer gowns or commission a custom piece for your unforgettable moments.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
                  <button onClick={() => navigateTo('dresses')} className="bg-[#FFB3C1] text-jc-charcoal px-8 md:px-10 py-3.5 md:py-4 rounded-full text-[11px] md:text-xs font-bold tracking-widest uppercase hover:bg-white transition-all duration-300 shadow-lg flex items-center justify-center gap-2">
                    Enter the Collection <ArrowRight size={16} />
                  </button>
                  <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="border border-white text-white px-8 md:px-10 py-3.5 md:py-4 rounded-full text-[11px] md:text-xs font-bold tracking-widest uppercase hover:bg-white hover:text-jc-charcoal transition-all duration-300 flex items-center justify-center backdrop-blur-[2px]">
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
              <button onClick={() => navigateTo('why-us')} className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-jc-rose hover:text-[#C28F8F] transition-colors duration-300">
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
                <button onClick={() => navigateTo('dresses')} className="hidden md:inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-jc-rose hover:text-[#C28F8F] transition-colors duration-300">
                  View All Dresses <ArrowRight size={14} />
                </button>
              </div>

              <Swiper
                modules={[Navigation, Pagination, Autoplay]}
                navigation
                pagination={{ clickable: true }}
                autoplay={{ delay: 5000, disableOnInteraction: true }}
                spaceBetween={20}
                slidesPerView={1.15}
                breakpoints={{ 640: { slidesPerView: 2, spaceBetween: 24 }, 1024: { slidesPerView: 3, spaceBetween: 28 } }}
                className="!pb-12"
              >
                {featuredDresses.map((dress) => (
                  <SwiperSlide key={dress.id}>
                    <div className="group cursor-pointer" onClick={() => openProduct(dress)}>
                      <div className="relative aspect-[3/4] overflow-hidden mb-4 bg-white">
                        <img src={dress.images[0]} alt={dress.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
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
                  <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl text-jc-charcoal mb-4 md:mb-6 leading-tight">Commission something entirely your own.</h2>
                  <p className="text-sm md:text-base text-jc-charcoal/60 font-light leading-relaxed mb-6 md:mb-8 max-w-md">
                    From first sketch to final fitting, we craft a dress that fits you in both style and silhouette. This is where Jaded goes beyond rental.
                  </p>
                  <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-jc-rose hover:text-[#C28F8F] transition-colors duration-300">
                    Enquire About Bespoke <ArrowRight size={14} />
                  </a>
                </div>
                <div className="order-1 md:order-2 aspect-[4/3] md:aspect-square overflow-hidden bg-jc-ivory">
                  <img src={ATELIER_IMAGE} alt="Bespoke atelier" className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" loading="lazy" />
                </div>
              </div>
            </div>
          </section>

          {/* MAKEUP TEASER */}
          <section className="py-16 md:py-24 bg-jc-ivory">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-center">
                <div className="aspect-[4/3] md:aspect-square overflow-hidden bg-white">
                  <img src={MAKEUP_IMAGES[0]} alt="Jaded Glam Studio makeup artistry" className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" loading="lazy" />
                </div>
                <div>
                  <p className="text-jc-rose text-[10px] md:text-xs font-bold tracking-[0.3em] uppercase mb-4">The Jaded Glam Studio</p>
                  <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl text-jc-charcoal mb-3 md:mb-4 leading-tight">The finishing touch to your Jaded look.</h2>
                  <p className="text-jc-rose font-medium mb-4">{MAKEUP_FROM_PRICE}</p>
                  <p className="text-sm md:text-base text-jc-charcoal/60 font-light leading-relaxed mb-6 md:mb-8 max-w-md">
                    Soft glam, bridal artistry, and editorial looks — our makeup artists bring out your best features so you feel effortlessly radiant from first photo to final dance.
                  </p>
                  <button onClick={() => navigateTo('makeup')} className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-jc-rose hover:text-[#C28F8F] transition-colors duration-300">
                    Explore Makeup <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          </section>

          <section className="py-16 md:py-20 bg-white border-y border-jc-rose/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-8 md:mb-10">
                <div>
                  <h2 className="font-serif text-xl sm:text-2xl md:text-3xl text-jc-charcoal mb-1">Arrive in Absolute Luxury</h2>
                  <p className="text-jc-charcoal/50 text-xs tracking-widest uppercase">The Jaded fleet</p>
                </div>
                <button onClick={() => navigateTo('cars')} className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-jc-rose hover:text-[#C28F8F] transition-colors duration-300 self-start md:self-auto">
                  View the Fleet <ArrowRight size={14} />
                </button>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                {cars.slice(0, 2).map((car) => (
                  <div key={car.id} className="group bg-jc-ivory border border-jc-rose/20 overflow-hidden hover:shadow-xl transition-all duration-500">
                    <div className="h-32 sm:h-44 overflow-hidden">
                      <img src={car.images[0]} alt={car.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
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

          <section className="py-16 md:py-20 bg-jc-ivory">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <div className="flex flex-col md:flex-row justify-between md:items-end gap-4 mb-8 md:mb-10">
                <div>
                  <h2 className="font-serif text-xl sm:text-2xl md:text-3xl text-jc-charcoal mb-1">A Glimpse of the Jaded World</h2>
                  <p className="text-jc-charcoal/50 text-xs tracking-widest uppercase">Real moments</p>
                </div>
                <button onClick={() => navigateTo('gallery')} className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-jc-rose hover:text-[#C28F8F] transition-colors duration-300 self-start md:self-auto">
                  View Full Gallery <ArrowRight size={14} />
                </button>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-3">
                {galleryImages.slice(0, 4).map(({ image: img, name }, i) => (
                  <div key={i} className="aspect-square overflow-hidden bg-white">
                    <img src={img} alt={name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" loading="lazy" />
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      )}

      {/* --- MAKEUP PAGE --- */}
      {currentPage === 'makeup' && (
        <div className="pt-24 md:pt-32 pb-16 md:pb-24 min-h-screen bg-jc-ivory page-transition">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">

            <div className="text-center mb-10 md:mb-16">
              <p className="text-jc-rose text-xs font-semibold tracking-widest uppercase mb-3 md:mb-4">The Jaded Glam Studio</p>
              <h1 className="font-serif text-3xl sm:text-4xl md:text-6xl text-jc-charcoal mb-3 md:mb-4">Makeup Artistry</h1>
              <div className="w-16 h-[1px] bg-jc-rose mx-auto mb-4" />
              <p className="text-jc-charcoal/60 text-sm md:text-base max-w-xl mx-auto leading-relaxed">
                Whether it's your wedding day, a matric dance, or a milestone celebration — our artists tailor every look to your features, outfit, and the moment.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-14 md:mb-20">
              {MAKEUP_IMAGES.map((img, i) => (
                <div key={i} className="aspect-[4/5] overflow-hidden bg-white shadow-sm hover:shadow-xl transition-all duration-500">
                  <img src={img} alt={`Jaded makeup artistry ${i + 1}`} className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" loading="lazy" />
                </div>
              ))}
            </div>

            {/* PRICING */}
            <div className="mb-14 md:mb-20">
              <div className="text-center mb-6 md:mb-8">
                <h2 className="font-serif text-2xl md:text-3xl text-jc-charcoal mb-2">Pricing</h2>
                <div className="w-12 h-[1px] bg-jc-rose mx-auto" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                {MAKEUP_SERVICES.map((service) => (
                  <div key={service.name} className="bg-white p-6 border border-jc-rose/10 transition-all duration-300 hover:shadow-md text-center">
                    <h3 className="font-serif text-lg md:text-xl text-jc-charcoal mb-1">{service.name}</h3>
                    <p className="text-jc-rose font-medium text-xl mb-3">{service.price}</p>
                    <p className="text-sm text-jc-charcoal/60 leading-relaxed">{service.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6 mb-14 md:mb-20">
              {[
                { icon: <Sparkles className="text-jc-rose mb-3" size={24} />, title: 'Bridal & Event Glam', desc: 'Long-wear, photo-ready makeup designed for your biggest moments — from ceremony to last dance.' },
                { icon: <Heart className="text-jc-rose mb-3" size={24} />, title: 'Private Glam Sessions', desc: 'One-on-one sessions where we design a look around your features, outfit, and personal style.' },
                { icon: <Scissors className="text-jc-rose mb-3" size={24} />, title: 'On-Location & Travel', desc: 'We come to you. Home, hotel, or venue — our artists arrive prepared for wherever the day takes you.' },
              ].map((service, i) => (
                <div key={i} className="bg-white p-6 md:p-8 border border-jc-rose/10 transition-all duration-300 hover:shadow-md">
                  {service.icon}
                  <h3 className="font-serif text-lg md:text-xl text-jc-charcoal mb-2">{service.title}</h3>
                  <p className="text-sm text-jc-charcoal/60 leading-relaxed">{service.desc}</p>
                </div>
              ))}
            </div>

            <div className="bg-white p-8 md:p-12 border border-jc-rose/20 shadow-sm max-w-2xl mx-auto text-center">
              <h2 className="font-serif text-2xl md:text-3xl text-jc-charcoal mb-2">What's Included</h2>
              <p className="text-jc-charcoal/60 text-sm mb-6">All packages include:</p>
              <ul className="text-sm text-jc-charcoal/70 space-y-2 mb-8 text-left max-w-md mx-auto">
                <li>• Skin prep and priming for long-lasting wear</li>
                <li>• Custom colour matching for your outfit and undertones</li>
                <li>• Lashes included</li>
                <li>• Setting spray and touch-up guidance</li>
              </ul>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <a href={`${WHATSAPP}?text=${encodeURIComponent('Hi Jaded, I would like to enquire about makeup services.')}`} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 bg-jc-rose text-white px-6 py-3 rounded-full text-xs font-bold tracking-widest uppercase hover:bg-[#C28F8F] transition-all duration-300 shadow-md">
                  <MessageCircle size={16} /> Book Makeup
                </a>
                <button onClick={() => navigateTo('contact')} className="flex items-center justify-center gap-2 border border-jc-rose text-jc-rose px-6 py-3 rounded-full text-xs font-bold tracking-widest uppercase hover:bg-jc-rose hover:text-white transition-all duration-300">
                  Contact Us <Send size={16} />
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* --- DRESSES --- */}
      {currentPage === 'dresses' && (
        <div className="pt-24 md:pt-32 pb-16 md:pb-24 min-h-screen bg-jc-ivory page-transition">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-10 md:mb-16">
              <h1 className="font-serif text-3xl sm:text-4xl md:text-6xl text-jc-charcoal mb-3 md:mb-4">The Collection</h1>
              <p className="text-jc-charcoal/50 text-xs md:text-sm tracking-widest uppercase">Find your perfect silhouette</p>
            </div>

            <div className="flex justify-center flex-wrap gap-5 md:gap-8 text-xs font-bold tracking-widest uppercase mb-10 md:mb-14">
              {(['All', 'Short', 'Long', 'Wedding'] as DressFilter[]).map((f) => (
                <button key={f} onClick={() => setDressFilter(f)}
                  className={`pb-2 border-b-2 transition-all duration-300 ${dressFilter === f ? 'border-jc-rose text-jc-rose' : 'border-transparent text-jc-charcoal/40 hover:text-jc-charcoal'}`}>
                  {f}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-3 sm:gap-x-6 gap-y-6 sm:gap-y-12">
              {filteredDresses.map((dress) => (
                <div key={dress.id} className={`group cursor-pointer p-2 sm:p-4 bg-white shadow-lg hover:shadow-2xl transition-all duration-500 ${dress.glow}`} onClick={() => openProduct(dress)}>
                  <div className="relative aspect-[3/4] overflow-hidden mb-2 sm:mb-4">
                    <img src={dress.images[0]} alt={dress.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                  </div>
                  <div className="text-center">
                    <h3 className="font-serif text-sm sm:text-lg text-jc-charcoal leading-tight">{dress.name}</h3>
                    <p className="text-jc-rose font-medium mt-1 text-xs sm:text-base">{dress.price}</p>
                    <p className="text-jc-charcoal/40 text-[10px] sm:text-xs mt-1">{dress.sizes.join(' / ')}</p>
                  </div>
                </div>
              ))}
            </div>

            {filteredDresses.length === 0 && (
              <p className="text-center text-jc-charcoal/50 mt-10">No dresses found in this category yet.</p>
            )}
          </div>
        </div>
      )}

      {/* --- WHY US --- */}
      {currentPage === 'why-us' && (
        <div className="pt-24 md:pt-32 pb-16 md:pb-24 min-h-screen bg-white page-transition">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-10 md:mb-16">
              <p className="text-jc-rose text-xs font-semibold tracking-widest uppercase mb-3 md:mb-4">Our Story</p>
              <h1 className="font-serif text-3xl sm:text-4xl md:text-6xl text-jc-charcoal mb-4 md:mb-6">The Jaded Difference</h1>
              <div className="w-16 h-[1px] bg-jc-rose mx-auto" />
            </div>

            <div className="space-y-10 md:space-y-12 text-base md:text-lg text-jc-charcoal/70 font-light leading-relaxed">
              <section>
                <h2 className="font-serif text-xl md:text-2xl text-jc-charcoal mb-3 md:mb-4">Redefining Luxury Rental</h2>
                <p>Jaded was born from a simple observation: finding the perfect dress for a significant event shouldn't be stressful, and you shouldn't have to wear the same dress as someone else. We curate a collection of high-quality, elegant gowns that make you feel like the best version of yourself, without the pressure of buying something you'll only wear once.</p>
              </section>
              <section>
                <h2 className="font-serif text-xl md:text-2xl text-jc-charcoal mb-3 md:mb-4">The Bespoke Atelier</h2>
                <p>For those who want something entirely their own, our Bespoke Atelier offers custom-made dresses. We work closely with you to understand your vision, select the finest fabrics, and craft a piece that fits you perfectly in both style and silhouette. From the first sketch to the final fitting, we bring your dream dress to life.</p>
              </section>
              <section>
                <h2 className="font-serif text-xl md:text-2xl text-jc-charcoal mb-3 md:mb-4">Our Commitment to You</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 mt-4 md:mt-6">
                  {[
                    { icon: <ShieldCheck className="text-jc-rose mb-3" size={24} />, title: 'Quality Assurance', desc: 'Every gown is meticulously inspected and professionally cleaned before it reaches you.' },
                    { icon: <Heart className="text-jc-rose mb-3" size={24} />, title: 'Personal Service', desc: 'We offer private fittings and styling advice to ensure you feel confident and beautiful.' },
                    { icon: <Gem className="text-jc-rose mb-3" size={24} />, title: 'Exclusive Curation', desc: "Our collection is carefully selected to offer unique, high-end designs you won't find elsewhere." },
                    { icon: <Scissors className="text-jc-rose mb-3" size={24} />, title: 'Custom Design', desc: 'Our bespoke service allows you to commission a dress that is uniquely tailored to your vision.' },
                  ].map((f, i) => (
                    <div key={i} className="bg-jc-ivory p-5 md:p-6 border border-jc-rose/10 transition-all duration-300 hover:shadow-md">
                      {f.icon}
                      <h3 className="font-medium text-jc-charcoal mb-2">{f.title}</h3>
                      <p className="text-sm">{f.desc}</p>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            <div className="mt-12 md:mt-16 text-center">
              <button onClick={() => navigateTo('dresses')} className="bg-jc-rose text-white px-8 py-4 rounded-full text-xs font-bold tracking-widest uppercase hover:bg-[#C28F8F] transition-all duration-300 shadow-lg">
                Explore the Collection
              </button>
            </div>
          </div>
        </div>
      )}

      {/* --- CARS --- */}
      {currentPage === 'cars' && (
        <div className="pt-24 md:pt-32 pb-16 md:pb-24 min-h-screen bg-jc-ivory page-transition">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-10 md:mb-16">
              <h1 className="font-serif text-3xl sm:text-4xl md:text-6xl text-jc-charcoal mb-3 md:mb-4">The Fleet</h1>
              <p className="text-jc-charcoal/50 text-xs md:text-sm tracking-widest uppercase">Arrive in absolute luxury</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              {cars.map((car) => (
                <div key={car.id} className="group bg-white border border-jc-rose/20 flex flex-col md:flex-row overflow-hidden hover:shadow-2xl transition-all duration-500">
                  <div className="w-full md:w-1/2 h-56 sm:h-64 md:h-auto overflow-hidden">
                    <CarSlideshow images={car.images} name={car.name} />
                  </div>
                  <div className="w-full md:w-1/2 p-6 md:p-8 flex flex-col justify-center">
                    <h3 className="font-serif text-xl md:text-2xl text-jc-charcoal mb-2">{car.name}</h3>
                    <p className="text-jc-rose font-medium mb-3 md:mb-4">{car.price}</p>
                    <p className="text-sm text-jc-charcoal/60 mb-5 md:mb-6">{car.desc}</p>
                    <a href={`${WHATSAPP}?text=${encodeURIComponent(`Hi Jaded, I would like to enquire about renting the ${car.name}.`)}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-jc-rose hover:text-[#C28F8F] transition-colors duration-300">
                      Enquire Now <ArrowRight size={14} />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* --- GALLERY --- */}
      {currentPage === 'gallery' && (
        <div className="pt-24 md:pt-32 pb-16 md:pb-24 min-h-screen bg-jc-ivory page-transition">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-10 md:mb-16">
              <h1 className="font-serif text-3xl sm:text-4xl md:text-6xl text-jc-charcoal mb-3 md:mb-4">The Gallery</h1>
              <p className="text-jc-charcoal/50 text-xs md:text-sm tracking-widest uppercase">Real moments in Jaded</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
              {galleryImages.map(({ image, name }, i) => (
                <div key={`${name}-${i}`} className="aspect-[3/4] overflow-hidden bg-white shadow-sm hover:shadow-xl transition-all duration-500">
                  <img src={image} alt={name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" loading="lazy" />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* --- CONTACT PAGE --- */}
      {currentPage === 'contact' && (
        <div className="pt-24 md:pt-32 pb-16 md:pb-24 min-h-screen bg-jc-ivory page-transition">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
            
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-jc-charcoal mb-4">Get in Touch</h1>
            <p className="text-jc-charcoal/60 text-sm md:text-base mb-12 max-w-lg mx-auto leading-relaxed">
              Whether you're looking for a private fitting, a custom bespoke piece, or have a question about our collection, we would love to hear from you.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="group bg-white p-8 border border-jc-rose/20 shadow-sm hover:shadow-lg transition-all duration-500 flex flex-col items-center justify-center">
                <div className="w-14 h-14 rounded-full bg-jc-ivory flex items-center justify-center text-jc-rose mb-4 group-hover:bg-jc-rose group-hover:text-white transition-colors duration-300">
                  <Phone size={24} />
                </div>
                <h3 className="font-serif text-xl text-jc-charcoal mb-1">WhatsApp Us</h3>
                <p className="text-sm text-jc-charcoal/50">+27 75 804 9136</p>
              </a>

              <a href="mailto:info@jadedcouture.com" className="group bg-white p-8 border border-jc-rose/20 shadow-sm hover:shadow-lg transition-all duration-500 flex flex-col items-center justify-center">
                <div className="w-14 h-14 rounded-full bg-jc-ivory flex items-center justify-center text-jc-rose mb-4 group-hover:bg-jc-rose group-hover:text-white transition-colors duration-300">
                  <Mail size={24} />
                </div>
                <h3 className="font-serif text-xl text-jc-charcoal mb-1">Email Us</h3>
                <p className="text-sm text-jc-charcoal/50">info@jadedcouture.com</p>
              </a>
            </div>

            <div className="bg-white p-8 md:p-12 border border-jc-rose/20 shadow-sm max-w-xl mx-auto">
              <h3 className="font-serif text-2xl text-jc-charcoal mb-3">Leave us a message</h3>
              <p className="text-sm text-jc-charcoal/60 mb-6">
                Click below to send us a direct message and we'll get back to you as soon as possible.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <a href={`${WHATSAPP}?text=${encodeURIComponent('Hi Jaded, I would like to leave a message.')}`} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 bg-jc-rose text-white px-6 py-3 rounded-full text-xs font-bold tracking-widest uppercase hover:bg-[#C28F8F] transition-all duration-300 shadow-md">
                  <MessageCircle size={16} /> Send via WhatsApp
                </a>
                <a href="mailto:info@jadedcouture.com?subject=Website Enquiry" className="flex items-center justify-center gap-2 border border-jc-rose text-jc-rose px-6 py-3 rounded-full text-xs font-bold tracking-widest uppercase hover:bg-jc-rose hover:text-white transition-all duration-300">
                  <Send size={16} /> Send via Email
                </a>
              </div>
            </div>
            
          </div>
        </div>
      )}

      {/* PRODUCT MODAL — Swiper with thumbnails */}
      {selectedDress && createPortal((
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-2 sm:p-4 bg-jc-charcoal/90 backdrop-blur-sm transition-opacity duration-300" role="dialog" aria-modal="true" aria-label={`${selectedDress.name} details`}>
          <div className="bg-white w-full max-w-5xl max-h-[95vh] sm:max-h-[90vh] overflow-y-auto sm:overflow-hidden flex flex-col md:flex-row relative smooth-scroll animate-[fadeIn_0.3s_ease-out]">
            <button type="button" onClick={() => setSelectedDress(null)} aria-label="Close dress details" className="fixed top-[max(0.75rem,env(safe-area-inset-top))] right-3 sm:right-6 z-[220] flex h-11 w-11 items-center justify-center rounded-full bg-white text-jc-charcoal shadow-lg ring-1 ring-jc-charcoal/10 hover:bg-jc-ivory transition-colors duration-300">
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
                {selectedDress.images.map((img, i) => (
                  <SwiperSlide key={i}>
                    <div className="w-full h-full flex items-center justify-center">
                      <img src={img} alt={`${selectedDress.name} ${i + 1}`} className="w-full h-full object-contain" />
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
                {selectedDress.images.map((img, i) => (
                  <SwiperSlide key={i}>
                    <div className="aspect-square overflow-hidden bg-white">
                      <img src={img} alt={`thumb ${i + 1}`} className="w-full h-full object-cover" />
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
              <a href={`${WHATSAPP}?text=${encodeURIComponent(`Hi Jaded, I'm interested in renting ${selectedDress.name}.`)}`} target="_blank" rel="noopener noreferrer" className="w-full bg-jc-rose text-white py-3.5 md:py-4 rounded-full text-xs font-bold tracking-widest uppercase hover:bg-[#C28F8F] transition-all duration-300 shadow-lg flex items-center justify-center gap-2">
                Book This Look <MessageCircle size={16} />
              </a>
            </div>
          </div>
        </div>
      ), document.body)}

      {/* FOOTER */}
      <footer id="contact-section" className="bg-jc-charcoal text-jc-ivory py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row justify-between items-center gap-6 md:gap-8">
          <div className="text-center md:text-left">
            <span className="font-cursive text-3xl md:text-4xl text-jc-rose">Jaded</span>
            <p className="text-xs text-jc-ivory/50 mt-2 tracking-widest uppercase">Luxury rentals and custom-made dresses</p>
          </div>
          <div className="flex gap-6">
            <a href="https://www.instagram.com/jadedcoutureofficial/" target="_blank" rel="noopener noreferrer" aria-label="Jaded Couture Official on Instagram" className="text-jc-ivory/70 hover:text-jc-rose transition-colors duration-300 p-1"><InstagramMark size={20} /></a>
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="text-jc-ivory/70 hover:text-jc-rose transition-colors duration-300 p-1"><MessageCircle size={20} /></a>
            <a href="mailto:info@jadedcouture.com" className="text-jc-ivory/70 hover:text-jc-rose transition-colors duration-300 p-1"><Mail size={20} /></a>
          </div>
          <div className="text-sm text-jc-ivory/50 text-center md:text-right flex flex-col gap-1">
            <p>© 2026 Jaded. All rights reserved.</p>
            <p className="text-sm md:text-base">Website by <a href="https://dovlix.com" target="_blank" rel="noopener noreferrer" className="font-bold text-jc-rose hover:text-white transition-colors duration-300">Dovlix</a></p>
          </div>
        </div>
      </footer>

      {/* FLOATING WHATSAPP */}
      <div className="fixed bottom-3 right-3 md:bottom-6 md:right-6 z-50">
        <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-1.5 md:gap-2 bg-jc-rose text-white pl-3.5 pr-2 md:pl-4 md:pr-2.5 py-2 md:py-2.5 rounded-full shadow-xl hover:bg-[#C28F8F] hover:scale-105 transition-all duration-300">
          <span className="text-[9px] md:text-[10px] font-bold tracking-widest uppercase">Book Fitting</span>
          <div className="w-6 h-6 md:w-7 md:h-7 bg-white/20 rounded-full flex items-center justify-center">
            <MessageCircle size={13} />
          </div>
        </a>
      </div>

    </div>
  )
}