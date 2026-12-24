import { useState, useEffect, useRef, useCallback, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { ArrowRight, ArrowUpRight, Menu, X, MessageCircle, Mail, ChevronRight, ChevronLeft, Scissors, ShieldCheck, Heart, Gem, Phone, Sparkles } from 'lucide-react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Thumbs } from 'swiper/modules'
import type { Swiper as SwiperType } from 'swiper'
import 'swiper/css/bundle'
/* ---------- your data (unchanged) ---------- */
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

type DressSeed = {
  slug: string
  name: string
  price: string
  length: 'Short' | 'Long' | 'Wedding'
  sizes: string[]
  style?: string
  desc?: string
  images: string[]
}

const C = 'https://res.cloudinary.com/enizzbs6/image/upload/'
const dressSeeds: DressSeed[] = [
  { slug: 'jaded-monroe', name: 'Jaded Monroe', price: 'R2,600', length: 'Short', sizes: ['M', 'L'], images: [C + 'v1796464831/fb26a2ef-4ab8-4824-908b-9bbeadb6b6b4.jpg', C + 'v1796464831/e8705f6d-e0de-4ff0-8b0b-d8f688388252.jpg'] },
  { slug: 'baby-belle', name: 'Baby Belle', price: 'R2,600', length: 'Short', sizes: ['S', 'M'], images: [C + 'v1795715544/IMG_3723.jpg'] },
  { slug: 'jadera', name: 'Jadèra', price: 'R16,000', length: 'Wedding', sizes: ['S', 'M', 'L'], images: [C + 'v1795719531/IMG_3704.jpg', C + 'v1795719512/f88432f5-33c2-4743-b999-4f34e7d285dd.jpg', C + 'v1795719522/IMG_3706.jpg'] },
  { slug: 'aurelia', name: 'Aurelia', price: 'R4,500', length: 'Long', sizes: ['S', 'M'], images: [C + 'v1795715318/c78fac4a-7451-4b55-969f-f0c3a6cabda7.jpg', C + 'v1795713660/7853e1dd-2c99-491a-933b-4564306cbebb.jpg', C + 'v1795713893/4aabb06a-a608-400c-92f7-f18a3f42c2b6.jpg'] },
  { slug: 'bella-elan', name: 'Bella Èlan', price: 'R6,000', length: 'Long', sizes: ['XS', 'S'], images: [C + 'v1795715766/IMG_3719.jpg'] },
  { slug: 'black-swan', name: 'Black Swan', price: 'R4,500', length: 'Long', sizes: ['M'], images: [C + 'v1795715929/eacce957-78e8-480c-a76e-201f0f3a974e.jpg', C + 'v1795715927/c4038ad4-22be-4513-871f-272039f7aed4.jpg'] },
  { slug: 'crystale', name: 'Crystale', price: 'R5,000', length: 'Long', sizes: ['M', 'L'], images: [C + 'v1795717237/IMG_3703.jpg', C + 'v1795716420/IMG_3701.jpg'] },
  { slug: 'jade-aurora', name: 'Jadè Aurora', price: 'R3,000', length: 'Long', sizes: ['S'], images: [C + 'v1795717559/IMG_3698.jpg'] },
  { slug: 'jade-diamante', name: 'Jade Diamantê', price: 'R5,000', length: 'Long', sizes: ['XS'], images: [C + 'v1796464830/cbd2797d-546e-4e7b-bb48-e8c24c356c3b.jpg', C + 'v1796464830/0f06cd54-15f6-4533-90d4-6650865e16bb.jpg'] },
  { slug: 'jade-eclipse', name: 'Jadè Eclipse', price: 'R4,000', length: 'Long', sizes: ['S', 'M'], images: [C + 'v1795717790/476529c6-f964-4d1a-b12a-f4fa68c0c1cd.jpg'] },
  { slug: 'jade-elysee', name: 'Jadè Elysèe', price: 'R4,800', length: 'Long', sizes: ['M'], images: [C + 'v1795717959/1ecdf012-8253-4029-ab7e-394cf415a8f0.jpg'] },
  { slug: 'jade-luxe', name: 'Jadè Luxe', price: 'R5,000', length: 'Long', sizes: ['XS', 'S'], images: [C + 'v1795718579/IMG_3708.jpg', C + 'v1795718636/IMG_1202.jpg'] },
  { slug: 'jade-orelia', name: 'Jade Orélia', price: 'R6,000', length: 'Long', sizes: ['M', 'L'], images: [C + 'v1798002418/87c462c0-e6d4-4b09-bdf2-095d365219f4.jpg', C + 'v1798002426/58431364-aa66-4699-8502-d21a24e5d254.jpg', C + 'v1798002448/74dbf26f-8541-421f-83ec-199ca69fd446.jpg'] },
  { slug: 'jade-privee', name: 'Jadè Privèe', price: 'R6,000', length: 'Long', sizes: ['S', 'M', 'L'], images: [C + 'v1795718893/c5c2da68-b896-4230-af1f-63a95c175b95.jpg', C + 'v1795788788/86d498f3-df4c-4bca-b48d-1cb3257ed942.jpg'] },
  { slug: 'jade-sienna', name: 'Jadè Sienna', price: 'R5,000', length: 'Long', sizes: ['L'], images: [C + 'v1795719157/8990394a-68ea-4901-b7db-0489bfd38f59.jpg', C + 'v1795719132/6fc56ce3-859b-4771-a48d-f4b55e8a85c6.jpg', C + 'v1795719197/73a46c13-a16a-478a-afc3-e37fd8ea2c38.jpg'] },
  { slug: 'jade-solange', name: 'Jadè Solange', price: 'R4,000', length: 'Long', sizes: ['XS'], style: 'Gold dress, off-shoulder train', images: [C + 'v1795720495/b785fdaf-38e8-4ffc-ba91-ab272ba94fb2.jpg', C + 'v1795720472/6580230a-8b0b-4012-80f6-206a73f4d63d.jpg'] },
  { slug: 'jaded-obsession', name: 'Jaded Obsession', price: 'R4,500', length: 'Long', sizes: ['L', 'XL'], images: [C + 'v1795719321/f0215299-f85b-4b0b-9e2c-9a346d00ab80.jpg', C + 'v1795719335/02acf4b8-5574-4000-afad-f4c8898b84fc.jpg'] },
  { slug: 'jaderesa', name: 'Jadèresa', price: 'R6,000', length: 'Long', sizes: ['S', 'M'], images: [C + 'v1795719621/1889dc9b-e1d3-4293-adea-ccf81c6a4bc4.jpg', C + 'v1795719612/a424431d-d5fc-4f90-97b7-b150596b5960.jpg'] },
  { slug: 'la-maison-de-jade', name: 'La Maison de Jadè', price: 'R5,000', length: 'Long', sizes: ['XS'], images: [C + 'v1795719791/b3070092-902e-4229-87c0-a0df190c9ad8.jpg', C + 'v1795719780/ef554fbe-60e0-4041-93da-3976a1f0f3a0.jpg', C + 'v1795719770/e5b88b26-7f54-499e-9798-ea37a085dc2d.jpg'] },
  { slug: 'luna-bleu', name: 'Luna Bleu', price: 'R5,000', length: 'Long', sizes: ['S', 'M'], images: [C + 'v1795719870/IMG_3722.jpg'] },
  { slug: 'maison-jade', name: 'Maison Jadè', price: 'R4,000', length: 'Long', sizes: ['S'], images: [C + 'v1796464830/6064f269-de86-4268-a5c6-b55e0d4fdabc.jpg', C + 'v1796464831/7aabaf38-cbf0-43b2-a2fd-3bec8163ff12.jpg'] },
  { slug: 'princess-diana', name: 'Princess Diana', price: 'R3,000', length: 'Long', sizes: ['S'], style: 'Green dress', images: [C + 'v1796544106/2c9c48cf-d4a7-4924-8832-8f4d857f4f5c.jpg', C + 'v1796544106/7d2c18ae-6f7d-4db6-bf36-778096c9c6f9.jpg'] },
  { slug: 'princess-valentina', name: 'Princess Valentina', price: 'R4,000', length: 'Long', sizes: ['S', 'M'], images: [C + 'v1795720323/IMG_3650.jpg', C + 'v1795720322/IMG_3649.jpg'] },
  { slug: 'royal-swan', name: 'Royal Swan', price: 'R5,000', length: 'Long', sizes: ['XS', 'S'], images: [C + 'v1795712339/IMG_3652.jpg', C + 'v1795712106/IMG_3651.jpg', C + 'v1795712073/1887cbaa-5d78-44ae-ada7-c3464762176e.jpg'] },
  { slug: 'scarlett-white', name: 'Scarlett White', price: 'R4,000', length: 'Long', sizes: ['M'], images: [C + 'v1795710709/709232f1-c146-4f95-8242-a016ceb60d54.jpg', C + 'v1795710697/7fa9b239-d759-4c06-87b7-add932c0055b.jpg'] },
  { slug: 'velvet-amour', name: 'Velvet Amour', price: 'R4,500', length: 'Long', sizes: ['M'], images: [C + 'v1795710399/IMG_3700.jpg'] },
  { slug: 'vivienna', name: 'Vivienna', price: 'R3,000', length: 'Long', sizes: ['M'], images: [C + 'v1795720650/b32be5f7-6683-49d1-afb8-d174d35fdede.jpg'] },
  { slug: 'scarlett-empress', name: 'Scarlett Empress', price: 'R5,000', length: 'Long', sizes: ['S', 'M'], images: [C + 'v1796464830/ab322714-1045-4eb3-ae8a-9f81e9621f2e.jpg', C + 'v1796464829/59a9b1a8-6534-4848-a405-0252572e01bf.jpg'] },
]

/* ---------- data ---------- */
const DEFAULT_DESC = 'A beautiful silhouette crafted for an unforgettable moment.'
const dresses = dressSeeds.map((s, i) => ({ id: i + 1, ...s, style: s.style ?? '', desc: s.desc ?? DEFAULT_DESC }))
type Dress = (typeof dresses)[number]
const cars = [
  { id: 1, name: 'Porsche 911 Carrera', price: 'R5,000/day', desc: 'Pure driving excellence. An unforgettable entrance, guaranteed.', images: PORSCHE_911_IMAGES },
  { id: 2, name: 'Porsche Cayenne', price: 'R5,000/day', desc: 'Luxury meets power. The perfect SUV for a grand arrival.', images: PORSCHE_CAYENNE_IMAGES },
]
const hidden = new Set(['vivienna', 'vivienne', 'baby-belle', 'crystale', 'jaded-obsession', 'luna-bleu', 'princess-diana', 'maison-jade', 'velvet-amour', 'jadera'])
const gallery = dressSeeds.filter(d => !hidden.has(d.slug)).map(d => ({ name: d.name, image: d.images[0] }))
type Page = 'home' | 'dresses' | 'cars' | 'why-us' | 'gallery' | 'contact' | 'makeup'
type Filter = 'All' | 'Short' | 'Long' | 'Wedding'
const LINKS: [string, Page][] = [['Dresses', 'dresses'], ['Makeup', 'makeup'], ['Car Rentals', 'cars'], ['Gallery', 'gallery'], ['Why Us', 'why-us'], ['Contact', 'contact']]
const wa = (t: string) => `${WHATSAPP}?text=${encodeURIComponent(t)}`

/* ---------- small pieces ---------- */
const TiaraIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 50" className={className} fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M10 40 L20 15 L35 30 L50 5 L65 30 L80 15 L90 40 Z" strokeLinejoin="round" />
    <circle cx="20" cy="15" r="2" fill="currentColor" /><circle cx="50" cy="5" r="2" fill="currentColor" /><circle cx="80" cy="15" r="2" fill="currentColor" />
    <path d="M5 40 Q50 50 95 40" strokeLinecap="round" />
  </svg>
)
const Instagram = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.8" /><circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" /><circle cx="18" cy="6" r="1" fill="currentColor" /></svg>
)

function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [on, setOn] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect() } }, { threshold: 0.12 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return <div ref={ref} style={{ transitionDelay: `${delay}ms` }} className={`transition-all duration-[1100ms] ease-[cubic-bezier(.2,.7,.1,1)] ${on ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'} ${className}`}>{children}</div>
}

const Eyebrow = ({ children }: { children: ReactNode }) => <p className="text-[11px] font-medium tracking-[0.28em] uppercase text-jc-rose mb-4">{children}</p>
const Pill = ({ children, onClick, href, tone = 'rose' }: { children: ReactNode; onClick?: () => void; href?: string; tone?: 'rose' | 'line' | 'dark' }) => {
  const c = `group inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-[12px] font-semibold tracking-[0.14em] uppercase transition-all duration-500 ${tone === 'rose' ? 'bg-jc-rose text-white hover:bg-jc-charcoal' : tone === 'dark' ? 'bg-jc-charcoal text-white hover:bg-jc-rose' : 'border border-jc-charcoal/20 text-jc-charcoal hover:border-jc-rose hover:text-jc-rose'}`
  return href ? <a href={href} target="_blank" rel="noopener noreferrer" className={c}>{children}</a> : <button type="button" onClick={onClick} className={c}>{children}</button>
}
const PageHead = ({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) => (
  <Reveal className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
    <Eyebrow>{eyebrow}</Eyebrow>
    <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-jc-charcoal leading-[1.02]">{title}</h1>
    {sub && <p className="mt-5 text-jc-charcoal/60 leading-relaxed">{sub}</p>}
  </Reveal>
)

/* ---------- preloader: "The Coronation" ---------- */
function Preloader({ done }: { done: () => void }) {
  const [out, setOut] = useState(false)
  useEffect(() => {
    const a = setTimeout(() => setOut(true), 4300), b = setTimeout(done, 5500)
    return () => { clearTimeout(a); clearTimeout(b) }
  }, [done])
  const skip = () => { setOut(true); setTimeout(done, 1100) }
  const dust = Array.from({ length: 18 }, (_, i) => ({ x: (i * 37 + 11) % 100, s: 4 + ((i * 5) % 9), d: ((i * 53) % 35) / 10, t: 4.5 + ((i * 7) % 5) }))
  const burst = [[-130, -80], [0, -120], [130, -80], [-170, 10], [170, 10], [-90, 70], [90, 70]]
  const edge = 'transition-transform duration-[1200ms] ease-[cubic-bezier(.75,0,.2,1)] delay-200'
  return (
    <div onClick={skip} role="status" aria-label="Loading Jaded" className={`fixed inset-0 z-[300] cursor-pointer overflow-hidden ${out ? 'pointer-events-none' : ''}`}>
      <style>{`
        .pl-glow{animation:plg 3.6s ease-in-out infinite}
        .pl-dust{position:absolute;bottom:-20px;border-radius:50%;background:radial-gradient(circle,#F6DADA,#C9A0A0);opacity:0;animation:pld linear infinite}
        .pl-out{fill:none;stroke:#C9A0A0;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:3400;stroke-dashoffset:3400;stroke-width:.8;animation:plo 2.1s .3s cubic-bezier(.5,0,.2,1) forwards,plb 1.2s 2.1s ease-out forwards}
        .pl-fill{opacity:0;fill:url(#plgrad);stroke:url(#plgrad);stroke-width:.5;stroke-linejoin:round;animation:plf 1.1s 2s ease-out forwards,plbold 1.4s 2s ease-out forwards,pls 2.6s 3.1s ease-in-out infinite;filter:drop-shadow(0 4px 14px rgba(201,160,160,.55))}
        .pl-crown{position:absolute;left:50%;top:-7%;margin-left:-.55em;line-height:1;opacity:0;filter:drop-shadow(0 8px 14px rgba(120,70,70,.35));animation:plc 1.1s 2s cubic-bezier(.3,1.4,.5,1) forwards,plfl 3.2s 3.2s ease-in-out infinite}
        .pl-b{position:absolute;left:50%;top:4%;line-height:1;opacity:0;animation:plx 1.3s 2.55s ease-out forwards}
        .pl-pen{position:absolute;top:60%;left:12%;opacity:0;color:#C9A0A0;filter:drop-shadow(0 0 8px #C9A0A0);animation:plp 2.1s .3s linear forwards}
        .pl-tag{opacity:0;animation:plt 1.2s 3s ease-out forwards}
        @keyframes plg{0%,100%{transform:scale(.9);opacity:.6}50%{transform:scale(1.08);opacity:1}}
        @keyframes pld{0%{opacity:0;transform:translateY(0)}15%{opacity:.8}100%{opacity:0;transform:translateY(-105vh)}}
        @keyframes plo{to{stroke-dashoffset:0}}
        @keyframes plb{to{stroke-width:2.6;opacity:.0}}
        @keyframes plf{to{opacity:1}}
        @keyframes plbold{from{stroke-width:.5}to{stroke-width:3}}
        @keyframes pls{0%,100%{filter:drop-shadow(0 4px 14px rgba(201,160,160,.5))}50%{filter:drop-shadow(0 4px 26px rgba(246,200,200,.95))}}
        @keyframes plc{0%{opacity:0;transform:translateY(-320%) rotate(-35deg) scale(1.4)}55%{opacity:1;transform:translateY(10%) rotate(8deg) scale(1)}75%{transform:translateY(-8%) rotate(-12deg)}100%{opacity:1;transform:translateY(0) rotate(-7deg)}}
        @keyframes plfl{0%,100%{transform:translateY(0) rotate(-7deg)}50%{transform:translateY(-5px) rotate(-3deg)}}
        @keyframes plx{0%{opacity:0;transform:translate(0,0) scale(.2)}20%{opacity:1}100%{opacity:0;transform:translate(var(--bx),var(--by)) scale(1.1) rotate(35deg)}}
        @keyframes plp{0%{left:12%;opacity:0;transform:translateY(0)}6%{opacity:1}25%{transform:translateY(-22px)}50%{transform:translateY(10px)}75%{transform:translateY(-16px)}94%{opacity:1}100%{left:88%;opacity:0;transform:translateY(0)}}
        @keyframes plt{from{opacity:0;transform:translateY(10px);letter-spacing:.1em}to{opacity:1;transform:none;letter-spacing:.34em}}
        @media (prefers-reduced-motion:reduce){.pl-out{animation:none;opacity:0}.pl-fill{animation:none;opacity:1;stroke-width:3}.pl-crown{animation:none;opacity:1;transform:rotate(-7deg)}.pl-b,.pl-pen,.pl-glow,.pl-dust{display:none}.pl-tag{animation:none;opacity:1;letter-spacing:.34em}}
      `}</style>

      <div className={`absolute inset-y-0 left-0 w-1/2 border-r border-jc-rose/30 bg-jc-ivory ${edge} ${out ? '-translate-x-full' : ''}`} />
      <div className={`absolute inset-y-0 right-0 w-1/2 border-l border-jc-rose/30 bg-jc-ivory ${edge} ${out ? 'translate-x-full' : ''}`} />

      <div className={`absolute inset-0 grid place-items-center transition-all duration-700 ease-out ${out ? 'scale-110 opacity-0 blur-sm' : ''}`}>
        <div className="pl-glow absolute h-[70vmin] w-[70vmin] rounded-full" style={{ background: 'radial-gradient(circle, rgba(201,160,160,.38) 0%, rgba(201,160,160,.12) 45%, transparent 70%)' }} />
        {dust.map((p, i) => <span key={i} className="pl-dust" style={{ left: `${p.x}%`, width: p.s, height: p.s, animationDelay: `${p.d}s`, animationDuration: `${p.t}s` }} />)}

        <div className="relative w-[min(90vw,620px)]" style={{ aspectRatio: '600 / 300' }}>
          <svg viewBox="0 0 600 300" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
            <defs>
              <linearGradient id="plgrad" gradientUnits="userSpaceOnUse" x1="-600" y1="0" x2="0" y2="0">
                <stop offset="0" stopColor="#B98585" /><stop offset=".3" stopColor="#E9BFBF" /><stop offset=".5" stopColor="#FFF4F0" /><stop offset=".7" stopColor="#E9BFBF" /><stop offset="1" stopColor="#B98585" />
                <animate attributeName="x1" from="-700" to="700" dur="2.8s" repeatCount="indefinite" />
                <animate attributeName="x2" from="-100" to="1300" dur="2.8s" repeatCount="indefinite" />
              </linearGradient>
            </defs>
            <text x="50%" y="236" textAnchor="middle" className="pl-out" style={{ fontFamily: 'Tangerine, cursive', fontSize: 200 }}>Jaded</text>
            <text x="50%" y="236" textAnchor="middle" className="pl-fill" style={{ fontFamily: 'Tangerine, cursive', fontSize: 200 }}>Jaded</text>
          </svg>
          <span className="pl-pen text-2xl" aria-hidden="true">✦</span>
          <span className="pl-crown select-none" style={{ fontSize: 'clamp(46px, 11vw, 88px)' }} aria-hidden="true">👑</span>
          {burst.map(([x, y], i) => <span key={i} className="pl-b select-none" style={{ ['--bx' as string]: `${x}px`, ['--by' as string]: `${y}px`, marginLeft: '-.5em', fontSize: 'clamp(16px, 3.4vw, 26px)', animationDelay: `${2.55 + i * 0.04}s` }} aria-hidden="true">✨</span>)}
          <p className="pl-tag absolute inset-x-0 -bottom-3 text-center font-serif text-[11px] uppercase text-jc-rose sm:text-xs">Rent elegance</p>
        </div>
      </div>
    </div>
  )
}

/* ---------- car slideshow ---------- */
function CarSlideshow({ images, name }: { images: string[]; name: string }) {
  const [i, setI] = useState(0)
  useEffect(() => {
    if (images.length < 2) return
    const t = window.setInterval(() => setI(n => (n + 1) % images.length), 4500)
    return () => window.clearInterval(t)
  }, [images.length])
  const go = (d: number) => setI(n => (n + d + images.length) % images.length)
  return (
    <div className="relative w-full h-full min-h-64 overflow-hidden bg-jc-ivory">
      {images.map((src, n) => <img key={src} src={src} alt={`${name} photograph ${n + 1}`} loading={n === 0 ? 'eager' : 'lazy'} className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${n === i ? 'opacity-100' : 'opacity-0'}`} />)}
      {images.length > 1 && <>
        <button type="button" onClick={() => go(-1)} aria-label="Previous photo" className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/85 p-2 shadow hover:bg-white"><ChevronLeft size={18} /></button>
        <button type="button" onClick={() => go(1)} aria-label="Next photo" className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/85 p-2 shadow hover:bg-white"><ChevronRight size={18} /></button>
        <div className="absolute bottom-3 inset-x-0 flex justify-center gap-2">{images.map((_, n) => <button key={n} type="button" onClick={() => setI(n)} aria-label={`Photo ${n + 1}`} className={`h-1.5 rounded-full transition-all ${n === i ? 'w-6 bg-jc-rose' : 'w-1.5 bg-white/80'}`} />)}</div>
      </>}
    </div>
  )
}

/* ---------- dress card ---------- */
function DressCard({ dress, onOpen, className = '' }: { dress: Dress; onOpen: (d: Dress) => void; className?: string }) {
  return (
    <button type="button" onClick={() => onOpen(dress)} className={`group text-left ${className}`}>
      <div className="relative aspect-[3/4] overflow-hidden rounded-[1.4rem] bg-white">
        <img src={dress.images[0]} alt={dress.name} loading="lazy" className={`absolute inset-0 h-full w-full object-cover transition-all duration-[1200ms] ease-out group-hover:scale-105 ${dress.images[1] ? 'group-hover:opacity-0' : ''}`} />
        {dress.images[1] && <img src={dress.images[1]} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-0 scale-105 transition-all duration-[1200ms] ease-out group-hover:opacity-100 group-hover:scale-100" />}
        <span className="absolute left-3 top-3 rounded-full bg-jc-ivory/90 px-3 py-1 text-[10px] font-semibold tracking-[0.16em] uppercase text-jc-charcoal/70 backdrop-blur">{dress.length}</span>
        <span className="absolute right-3 bottom-3 grid h-10 w-10 place-items-center rounded-full bg-white text-jc-charcoal opacity-0 translate-y-2 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0"><ArrowUpRight size={18} /></span>
      </div>
      <div className="mt-4 flex items-start justify-between gap-3 px-1">
        <div><h3 className="font-serif text-xl text-jc-charcoal leading-tight">{dress.name}</h3><p className="mt-1 text-[11px] tracking-[0.14em] uppercase text-jc-charcoal/40">{dress.sizes.join(' · ')}</p></div>
        <p className="font-medium text-jc-rose whitespace-nowrap">{dress.price}</p>
      </div>
    </button>
  )
}

/* ================================================================== */
export default function Jaded() {
  const [loading, setLoading] = useState(true)
  const [menu, setMenu] = useState(false)
  const [page, setPage] = useState<Page>('home')
  const [filter, setFilter] = useState<Filter>('All')
  const [selected, setSelected] = useState<Dress | null>(null)
  const [thumbs, setThumbs] = useState<SwiperType | null>(null)
  const finish = useCallback(() => setLoading(false), [])

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    const on = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => { const y = window.scrollY; document.documentElement.style.setProperty('--sy', reduce ? '0' : String(Math.min(y, 900))) }) }
    window.addEventListener('scroll', on, { passive: true })
    return () => { window.removeEventListener('scroll', on); cancelAnimationFrame(raf) }
  }, [])

  useEffect(() => {
    const lock = !!selected || menu
    const prev = document.body.style.overflow
    if (lock) document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = prev }
  }, [selected, menu])

  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') { setMenu(false); setSelected(null) } }
    const r = () => { if (window.innerWidth >= 1024) setMenu(false) }
    window.addEventListener('keydown', k); window.addEventListener('resize', r, { passive: true })
    return () => { window.removeEventListener('keydown', k); window.removeEventListener('resize', r) }
  }, [])

  const go = (p: Page, f?: Filter) => { setPage(p); setMenu(false); if (f) setFilter(f); window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior }) }
  const open = (d: Dress) => { setSelected(d); setThumbs(null) }
  const shown = dresses.filter(d => filter === 'All' || d.length === filter)
  const featured = [dresses.find(d => d.length === 'Wedding'), dresses.find(d => d.name === 'Aurelia'), dresses.find(d => d.name === 'Jadè Luxe'), dresses.find(d => d.length === 'Short'), dresses.find(d => d.name === 'Royal Swan')].filter(Boolean) as Dress[]

  return (
    <div className="min-h-screen bg-jc-ivory text-jc-charcoal font-sans selection:bg-jc-rose/30 overflow-x-hidden">
      <style>{`
        html{scroll-behavior:smooth;-webkit-tap-highlight-color:transparent}
        body{overscroll-behavior-y:none}
        .pg{animation:pg .9s cubic-bezier(.2,.7,.1,1) both}
        @keyframes pg{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
        @keyframes mq{to{transform:translateX(-50%)}}
        @keyframes up{from{opacity:0;transform:translateY(100%)}to{opacity:1;transform:none}}
        .noscroll::-webkit-scrollbar{display:none}.noscroll{scrollbar-width:none}
        .swiper-button-next,.swiper-button-prev{color:#C9A0A0!important;transform:scale(.6)}
        .jc-thumbs .swiper-slide{opacity:.45;transition:opacity .25s;cursor:pointer;border-radius:10px;overflow:hidden}
        .jc-thumbs .swiper-slide-thumb-active{opacity:1;outline:1.5px solid #C9A0A0;outline-offset:-1.5px}
        @media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}*,*::before,*::after{animation-duration:.01ms!important;transition-duration:.01ms!important}}
      `}</style>

      {loading && <Preloader done={finish} />}

      {/* NAV: floating pill */}
      <header className="fixed inset-x-0 top-0 z-[100] px-3 pt-3 md:px-5">
        <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-jc-rose/20 bg-jc-ivory/80 py-2 pl-5 pr-2 shadow-[0_8px_30px_-12px_rgba(60,30,30,.25)] backdrop-blur-xl">
          <button type="button" onClick={() => go('home')} className="relative flex items-center gap-2" aria-label="Jaded home">
            <TiaraIcon className="h-4 w-8 text-jc-rose" /><span className="font-cursive text-4xl leading-none text-jc-rose pt-1">Jaded</span>
          </button>
          <div className="hidden lg:flex items-center gap-1 text-[12px] font-medium tracking-[0.12em] uppercase">
            {LINKS.map(([l, p]) => <button key={p} type="button" onClick={() => go(p, p === 'dresses' ? 'All' : undefined)} className={`relative rounded-full px-4 py-2 transition-colors duration-300 hover:text-jc-rose ${page === p ? 'text-jc-rose bg-jc-rose/10' : 'text-jc-charcoal/70'}`}>{l}</button>)}
          </div>
          <div className="flex items-center gap-2">
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="hidden sm:inline-flex rounded-full bg-jc-charcoal px-5 py-2.5 text-[11px] font-semibold tracking-[0.14em] uppercase text-white transition-colors duration-500 hover:bg-jc-rose">Book Fitting</a>
            <button type="button" onClick={() => setMenu(o => !o)} aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} className="lg:hidden grid h-11 w-11 place-items-center rounded-full bg-jc-rose/10 text-jc-charcoal">{menu ? <X size={20} /> : <Menu size={20} />}</button>
          </div>
        </nav>
      </header>

      {menu && (
        <div className="fixed inset-0 z-[90] overflow-y-auto bg-jc-ivory px-7 pb-10 pt-28" style={{ animation: 'pg .5s ease both' }}>
          <div className="flex flex-col">
            {[['Home', 'home'], ...LINKS].map(([l, p], i) => <button key={p} type="button" onClick={() => go(p as Page, p === 'dresses' ? 'All' : undefined)} style={{ animation: `up .8s ${i * 70}ms cubic-bezier(.2,.7,.1,1) both` }} className="border-b border-jc-rose/15 py-4 text-left font-serif text-4xl text-jc-charcoal">{l}</button>)}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">{(['Short', 'Long', 'Wedding'] as Filter[]).map(f => <button key={f} type="button" onClick={() => go('dresses', f)} className="rounded-full border border-jc-rose/30 px-5 py-2.5 text-xs tracking-[0.14em] uppercase text-jc-charcoal/70">{f}</button>)}</div>
          <div className="mt-8"><Pill href={WHATSAPP}>Book a Fitting</Pill></div>
        </div>
      )}

      <main key={page} className="pg">
        {/* ============ HOME ============ */}
        {page === 'home' && <>
          <section className="px-3 pt-[76px] md:px-5">
            <div className="relative h-[62svh] min-h-[360px] overflow-hidden rounded-[2rem] bg-jc-charcoal md:h-[76svh] md:rounded-[3rem]">
              <video autoPlay loop muted playsInline preload="metadata" poster={POSTER_IMAGE} className="absolute inset-0 h-full w-full object-cover object-top will-change-transform" style={{ transform: 'translateY(calc(var(--sy,0) * 0.08px)) scale(1.08)' }}>
                <source src={HERO_VIDEO} type="video/mp4" />
              </video>
              <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-[10px] font-semibold tracking-[0.22em] uppercase text-jc-charcoal backdrop-blur"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-jc-rose" />Scroll</div>
            </div>
          </section>

          <section className="mx-auto max-w-4xl px-6 pb-20 pt-14 text-center md:pb-28 md:pt-20">
            <Reveal><Eyebrow>Luxury rentals &amp; custom-made dresses</Eyebrow></Reveal>
            <Reveal delay={100}><h1 className="font-serif text-5xl leading-[0.98] sm:text-6xl md:text-8xl">Rent elegance.<br />Rent <span className="font-cursive text-jc-rose text-[1.25em] leading-none">Jaded</span></h1></Reveal>
            <Reveal delay={200}><p className="mx-auto mt-7 max-w-md leading-relaxed text-jc-charcoal/60">Step into a world of elegance. Rent a designer gown, or commission a custom piece for the moments you will never forget.</p></Reveal>
            <Reveal delay={300} className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Pill onClick={() => go('dresses', 'All')}>Enter the collection <ArrowRight size={15} /></Pill>
              <Pill href={WHATSAPP} tone="line">Book a private fitting</Pill>
            </Reveal>
          </section>

          {/* marquee */}
          <div className="overflow-hidden border-y border-jc-rose/20 bg-white py-5" aria-hidden="true">
            <div className="flex w-max items-center gap-10 whitespace-nowrap font-cursive text-4xl text-jc-rose/80" style={{ animation: 'mq 38s linear infinite' }}>
              {Array.from({ length: 2 }).map((_, k) => <div key={k} className="flex items-center gap-10">{['Bridal', 'Evening', 'Bespoke', 'Glam', 'Arrivals', 'Matric Dance'].map(w => <span key={w} className="flex items-center gap-10">{w}<Sparkles size={16} className="text-jc-rose/50" /></span>)}</div>)}
            </div>
          </div>

          {/* featured: snap scroller */}
          <section className="py-20 md:py-28">
            <div className="mx-auto mb-10 flex max-w-7xl items-end justify-between gap-4 px-5 md:px-8">
              <Reveal><Eyebrow>The collection</Eyebrow><h2 className="font-serif text-4xl md:text-6xl leading-none">Featured silhouettes</h2></Reveal>
              <button type="button" onClick={() => go('dresses', 'All')} className="hidden items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase text-jc-rose md:inline-flex">View all <ArrowRight size={14} /></button>
            </div>
            <div className="noscroll flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 md:gap-6 md:px-8">
              {featured.map((d, i) => <DressCard key={d.id} dress={d} onOpen={open} className={`w-[72vw] shrink-0 snap-center sm:w-[42vw] lg:w-[26vw] ${i % 2 ? 'md:mt-10' : ''}`} />)}
              <button type="button" onClick={() => go('dresses', 'All')} className="grid w-[52vw] shrink-0 snap-center place-items-center rounded-[1.4rem] border border-dashed border-jc-rose/40 text-center font-serif text-2xl text-jc-rose sm:w-[26vw] lg:w-[16vw]">See the<br />whole<br />collection</button>
            </div>
          </section>

          {/* bento */}
          <section className="mx-auto max-w-7xl px-4 pb-20 md:px-8 md:pb-28">
            <Reveal className="mb-10 text-center"><Eyebrow>More than dresses</Eyebrow><h2 className="font-serif text-4xl md:text-6xl leading-none">The full Jaded experience</h2></Reveal>
            <div className="grid gap-4 md:grid-cols-3 md:grid-rows-2 md:gap-5 md:h-[760px]">
              {([
                ['Bespoke Atelier', 'Commission something entirely your own.', ATELIER_IMAGE, () => window.open(WHATSAPP, '_blank'), 'md:col-span-2 md:row-span-1 aspect-[4/3] md:aspect-auto'],
                ['The Glam Studio', MAKEUP_FROM_PRICE, MAKEUP_IMAGES[0], () => go('makeup'), 'md:row-span-2 aspect-[4/5] md:aspect-auto'],
                ['Jaded Car Rentals', 'Arrive in absolute luxury.', cars[0].images[0], () => go('cars'), 'md:col-span-2 aspect-[4/3] md:aspect-auto'],
              ] as [string, string, string, () => void, string][]).map(([t, s, img, fn, cls], i) => (
                <Reveal key={t} delay={i * 120} className={`${cls}`}>
                  <button type="button" onClick={fn} className="group relative block h-full w-full overflow-hidden rounded-[1.8rem] text-left">
                    <img src={img} alt={t} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-jc-charcoal/70 via-transparent to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 text-white"><div><h3 className="font-serif text-3xl md:text-4xl">{t}</h3><p className="mt-1 text-sm text-white/80">{s}</p></div><span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white text-jc-charcoal transition-transform duration-500 group-hover:rotate-45"><ArrowUpRight size={18} /></span></div>
                  </button>
                </Reveal>
              ))}
            </div>
          </section>

          {/* philosophy */}
          <section className="bg-white px-6 py-24 text-center md:py-36">
            <Reveal className="mx-auto max-w-3xl">
              <Eyebrow>The Jaded philosophy</Eyebrow>
              <h2 className="font-serif text-4xl leading-[1.05] md:text-7xl">Luxury shouldn’t be worn once and <span className="italic text-jc-rose">forgotten.</span></h2>
              <p className="mx-auto mt-7 max-w-lg leading-relaxed text-jc-charcoal/60">We curate gowns that feel made for you, because the moment should be unforgettable, even if the dress is borrowed.</p>
              <div className="mt-9"><Pill tone="line" onClick={() => go('why-us')}>Read our story <ArrowRight size={14} /></Pill></div>
            </Reveal>
          </section>

          {/* gallery strip */}
          <section className="px-3 py-20 md:px-5 md:py-28">
            <div className="mx-auto mb-10 flex max-w-7xl items-end justify-between px-2"><Reveal><Eyebrow>Real moments</Eyebrow><h2 className="font-serif text-4xl md:text-6xl leading-none">A glimpse of the Jaded world</h2></Reveal><button type="button" onClick={() => go('gallery')} className="hidden items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase text-jc-rose md:inline-flex">Full gallery <ArrowRight size={14} /></button></div>
            <div className="mx-auto grid max-w-7xl grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
              {gallery.slice(0, 4).map((g, i) => <Reveal key={g.name} delay={i * 90} className={i % 2 ? 'md:mt-12' : ''}><div className="aspect-[3/4] overflow-hidden rounded-[1.4rem] bg-white"><img src={g.image} alt={g.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1200ms] hover:scale-105" /></div></Reveal>)}
            </div>
          </section>

          <section className="px-3 pb-6 md:px-5">
            <Reveal className="mx-auto max-w-7xl rounded-[2rem] bg-jc-rose px-6 py-16 text-center text-white md:rounded-[3rem] md:py-24">
              <span className="font-cursive text-6xl md:text-8xl leading-none">Your moment</span>
              <p className="mx-auto mt-4 max-w-md text-white/85">Book a private fitting and let us find the dress that is unmistakably yours.</p>
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-[12px] font-semibold tracking-[0.14em] uppercase text-jc-charcoal transition-colors hover:bg-jc-charcoal hover:text-white">Book on WhatsApp <MessageCircle size={16} /></a>
            </Reveal>
          </section>
        </>}

        {/* ============ DRESSES ============ */}
        {page === 'dresses' && (
          <div className="mx-auto max-w-7xl px-4 pb-24 pt-32 md:px-8 md:pt-40">
            <PageHead eyebrow="Find your silhouette" title="The Collection" />
            <div className="mb-12 flex flex-wrap justify-center gap-2">
              {(['All', 'Short', 'Long', 'Wedding'] as Filter[]).map(f => <button key={f} type="button" onClick={() => setFilter(f)} aria-pressed={filter === f} className={`rounded-full px-6 py-2.5 text-[12px] font-semibold tracking-[0.14em] uppercase transition-all duration-300 ${filter === f ? 'bg-jc-charcoal text-white' : 'bg-white text-jc-charcoal/60 hover:text-jc-rose'}`}>{f}</button>)}
            </div>
            <p className="mb-6 text-center text-xs tracking-[0.16em] uppercase text-jc-charcoal/40">{shown.length} pieces</p>
            <div className="grid grid-cols-2 gap-x-3 gap-y-10 md:gap-x-6 lg:grid-cols-4">
              {shown.map((d, i) => <Reveal key={d.id} delay={(i % 4) * 70}><DressCard dress={d} onOpen={open} /></Reveal>)}
            </div>
          </div>
        )}

        {/* ============ MAKEUP ============ */}
        {page === 'makeup' && (
          <div className="mx-auto max-w-6xl px-4 pb-24 pt-32 md:px-8 md:pt-40">
            <PageHead eyebrow="The Jaded Glam Studio" title="Makeup artistry" sub="Your wedding day, a matric dance or a milestone celebration. Our artists tailor every look to your features, your outfit and the moment." />
            <div className="grid gap-4 md:grid-cols-2 md:gap-6">{MAKEUP_IMAGES.map((img, i) => <Reveal key={img} delay={i * 120}><div className={`aspect-[4/5] overflow-hidden rounded-[1.8rem] ${i ? 'md:mt-14' : ''}`}><img src={img} alt={`Jaded makeup artistry ${i + 1}`} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1400ms] hover:scale-105" /></div></Reveal>)}</div>
            <Reveal className="mt-20"><h2 className="mb-8 text-center font-serif text-4xl">Pricing</h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{MAKEUP_SERVICES.map(s => <div key={s.name} className="rounded-3xl bg-white p-7 text-center"><h3 className="font-serif text-xl">{s.name}</h3><p className="my-2 text-2xl font-medium text-jc-rose">{s.price}</p><p className="text-sm leading-relaxed text-jc-charcoal/60">{s.desc}</p></div>)}</div>
            </Reveal>
            <Reveal className="mt-14 grid gap-4 md:grid-cols-3">
              {[[Sparkles, 'Bridal & event glam', 'Long-wear, photo-ready makeup from ceremony to last dance.'], [Heart, 'Private glam sessions', 'A look designed around your features, outfit and style.'], [Scissors, 'On-location & travel', 'Home, hotel or venue, we arrive prepared.']].map(([I, t, d]) => { const Icon = I as typeof Sparkles; return <div key={t as string} className="rounded-3xl border border-jc-rose/20 p-7"><Icon className="mb-3 text-jc-rose" size={24} /><h3 className="mb-2 font-serif text-xl">{t as string}</h3><p className="text-sm leading-relaxed text-jc-charcoal/60">{d as string}</p></div> })}
            </Reveal>
            <Reveal className="mx-auto mt-14 max-w-xl rounded-[2rem] bg-white p-9 text-center">
              <h2 className="font-serif text-3xl">What’s included</h2>
              <ul className="mx-auto my-6 max-w-sm space-y-2 text-left text-sm text-jc-charcoal/70">{['Skin prep and priming for long-lasting wear', 'Custom colour matching for your outfit and undertones', 'Lashes included', 'Setting spray and touch-up guidance'].map(x => <li key={x} className="flex gap-3"><Sparkles size={14} className="mt-1 shrink-0 text-jc-rose" />{x}</li>)}</ul>
              <div className="flex flex-col justify-center gap-3 sm:flex-row"><Pill href={wa('Hi Jaded, I would like to enquire about makeup services.')}><MessageCircle size={15} /> Book makeup</Pill><Pill tone="line" onClick={() => go('contact')}>Contact us</Pill></div>
            </Reveal>
          </div>
        )}

        {/* ============ CARS ============ */}
        {page === 'cars' && (
          <div className="mx-auto max-w-6xl px-4 pb-24 pt-32 md:px-8 md:pt-40">
            <PageHead eyebrow="Arrive in absolute luxury" title="The Fleet" />
            <div className="space-y-6">
              {cars.map((c, i) => (
                <Reveal key={c.id}><div className={`grid overflow-hidden rounded-[2rem] bg-white md:grid-cols-2 ${i % 2 ? 'md:[&>div:first-child]:order-2' : ''}`}>
                  <div className="aspect-[4/3] md:aspect-auto"><CarSlideshow images={c.images} name={c.name} /></div>
                  <div className="flex flex-col justify-center p-8 md:p-14"><h2 className="font-serif text-3xl md:text-4xl">{c.name}</h2><p className="mt-2 font-medium text-jc-rose">{c.price}</p><p className="mb-7 mt-4 leading-relaxed text-jc-charcoal/60">{c.desc}</p><div><Pill href={wa(`Hi Jaded, I would like to enquire about renting the ${c.name}.`)}>Enquire now <ArrowRight size={14} /></Pill></div></div>
                </div></Reveal>
              ))}
            </div>
          </div>
        )}

        {/* ============ GALLERY ============ */}
        {page === 'gallery' && (
          <div className="mx-auto max-w-7xl px-3 pb-24 pt-32 md:px-6 md:pt-40">
            <PageHead eyebrow="Real moments" title="The Gallery" />
            <div className="columns-2 gap-3 md:columns-3 md:gap-5 lg:columns-4">
              {gallery.map((g, i) => <Reveal key={g.name} delay={(i % 4) * 60} className="mb-3 md:mb-5"><div className="overflow-hidden rounded-[1.3rem] bg-white"><img src={g.image} alt={g.name} loading="lazy" className="w-full object-cover transition-transform duration-[1200ms] hover:scale-105" style={{ aspectRatio: i % 3 === 1 ? '4/5' : '3/4' }} /></div></Reveal>)}
            </div>
          </div>
        )}

        {/* ============ WHY US ============ */}
        {page === 'why-us' && (
          <div className="mx-auto max-w-4xl px-5 pb-24 pt-32 md:pt-40">
            <PageHead eyebrow="Our story" title="The Jaded difference" />
            {[['Redefining luxury rental', 'Jaded was born from a simple observation: finding the perfect dress for a significant event shouldn’t be stressful, and you shouldn’t wear the same dress as someone else. We curate elegant, high-quality gowns that make you feel like the best version of yourself, without the pressure of buying something you’ll wear once.'], ['The Bespoke Atelier', 'For those who want something entirely their own, our atelier makes custom dresses. We work closely with you to understand your vision, select the finest fabrics and craft a piece that fits in both style and silhouette, from first sketch to final fitting.']].map(([t, p]) => <Reveal key={t} className="mb-12"><h2 className="mb-3 font-serif text-3xl md:text-4xl">{t}</h2><p className="text-lg font-light leading-relaxed text-jc-charcoal/70">{p}</p></Reveal>)}
            <div className="grid gap-4 sm:grid-cols-2">
              {[[ShieldCheck, 'Quality assurance', 'Every gown is inspected and professionally cleaned before it reaches you.'], [Heart, 'Personal service', 'Private fittings and styling advice so you feel confident and beautiful.'], [Gem, 'Exclusive curation', 'Unique, high-end designs you won’t find elsewhere.'], [Scissors, 'Custom design', 'Commission a dress tailored to your vision.']].map(([I, t, d], i) => { const Icon = I as typeof Gem; return <Reveal key={t as string} delay={i * 80}><div className="h-full rounded-3xl bg-white p-7"><Icon className="mb-3 text-jc-rose" size={24} /><h3 className="mb-2 font-medium">{t as string}</h3><p className="text-sm leading-relaxed text-jc-charcoal/60">{d as string}</p></div></Reveal> })}
            </div>
            <div className="mt-14 text-center"><Pill onClick={() => go('dresses', 'All')}>Explore the collection</Pill></div>
          </div>
        )}

        {/* ============ CONTACT ============ */}
        {page === 'contact' && (
          <div className="mx-auto max-w-3xl px-5 pb-24 pt-32 text-center md:pt-40">
            <PageHead eyebrow="Say hello" title="Get in touch" sub="A private fitting, a bespoke piece or a question about the collection? We’d love to hear from you." />
            <div className="grid gap-4 sm:grid-cols-2">
              {[[WHATSAPP, Phone, 'WhatsApp us', '+27 75 804 9136'], ['mailto:info@jadedcouture.com', Mail, 'Email us', 'info@jadedcouture.com']].map(([h, I, t, s], i) => { const Icon = I as typeof Mail; return <Reveal key={t as string} delay={i * 100}><a href={h as string} target="_blank" rel="noopener noreferrer" className="group flex h-full flex-col items-center rounded-[2rem] bg-white p-9 transition-shadow hover:shadow-xl"><span className="mb-4 grid h-14 w-14 place-items-center rounded-full bg-jc-ivory text-jc-rose transition-colors duration-300 group-hover:bg-jc-rose group-hover:text-white"><Icon size={22} /></span><h3 className="font-serif text-2xl">{t as string}</h3><p className="mt-1 text-sm text-jc-charcoal/50">{s as string}</p></a></Reveal> })}
            </div>
            <Reveal className="mt-8"><Pill href={wa('Hi Jaded, I would like to leave a message.')}><MessageCircle size={15} /> Send a message</Pill></Reveal>
          </div>
        )}
      </main>

      {/* FOOTER */}
      <footer className="mx-3 mb-3 rounded-[2rem] bg-jc-charcoal px-6 py-14 text-jc-ivory md:mx-5 md:rounded-[3rem] md:px-14 md:py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-10 md:flex-row md:items-end">
          <div className="text-center md:text-left"><TiaraIcon className="mx-auto h-6 w-12 text-jc-rose md:mx-0" /><span className="font-cursive text-7xl leading-none text-jc-rose md:text-9xl">Jaded</span><p className="mt-3 text-[11px] tracking-[0.22em] uppercase text-jc-ivory/50">Luxury rentals and custom-made dresses</p></div>
          <div className="flex flex-col items-center gap-6 md:items-end">
            <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-jc-ivory/70">{LINKS.map(([l, p]) => <button key={p} type="button" onClick={() => go(p, p === 'dresses' ? 'All' : undefined)} className="transition-colors hover:text-jc-rose">{l}</button>)}</div>
            <div className="flex gap-3">{[['https://www.instagram.com/jadedcoutureofficial/', <Instagram key="i" />, 'Instagram'], [WHATSAPP, <MessageCircle key="w" size={20} />, 'WhatsApp'], ['mailto:info@jadedcouture.com', <Mail key="m" size={20} />, 'Email']].map(([h, ic, l]) => <a key={l as string} href={h as string} target="_blank" rel="noopener noreferrer" aria-label={l as string} className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-jc-ivory/70 transition-colors hover:border-jc-rose hover:text-jc-rose">{ic as ReactNode}</a>)}</div>
            <p className="text-xs text-jc-ivory/40">© 2026 Jaded. All rights reserved. Website by <a href="https://dovlix.com" target="_blank" rel="noopener noreferrer" className="font-semibold text-jc-rose">Dovlix</a></p>
          </div>
        </div>
      </footer>

      <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" aria-label="Book a fitting on WhatsApp" className="fixed bottom-4 right-4 z-50 grid h-14 w-14 place-items-center rounded-full bg-jc-rose text-white shadow-xl transition-transform duration-300 hover:scale-110 md:bottom-6 md:right-6"><MessageCircle size={22} /></a>

      {/* PRODUCT SHEET */}
      {selected && createPortal(
        <div className="fixed inset-0 z-[200] flex items-end justify-center bg-jc-charcoal/70 backdrop-blur-sm sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-label={`${selected.name} details`} onClick={() => setSelected(null)}>
          <div onClick={e => e.stopPropagation()} style={{ animation: 'up .7s cubic-bezier(.2,.7,.1,1) both' }} className="relative flex max-h-[94svh] w-full max-w-5xl flex-col overflow-y-auto rounded-t-[2rem] bg-jc-ivory sm:rounded-[2rem] md:flex-row md:overflow-hidden">
            <button type="button" onClick={() => setSelected(null)} aria-label="Close details" className="sticky top-3 z-20 ml-auto mr-3 mt-3 grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white shadow-lg md:absolute md:right-4 md:top-4 md:m-0"><X size={20} /></button>
            <div className="-mt-14 w-full p-4 md:mt-0 md:w-3/5 md:p-8">
              <Swiper modules={[Navigation, Thumbs]} navigation thumbs={{ swiper: thumbs && !thumbs.destroyed ? thumbs : null }} spaceBetween={8} className="aspect-[3/4] w-full overflow-hidden rounded-[1.4rem] bg-white md:aspect-[4/5]">
                {selected.images.map((img, i) => <SwiperSlide key={img}><img src={img} alt={`${selected.name} ${i + 1}`} className="h-full w-full object-contain" /></SwiperSlide>)}
              </Swiper>
              {selected.images.length > 1 && <Swiper onSwiper={setThumbs} modules={[Thumbs]} spaceBetween={8} slidesPerView={5} watchSlidesProgress className="jc-thumbs mt-3 w-full">{selected.images.map((img, i) => <SwiperSlide key={img}><div className="aspect-square bg-white"><img src={img} alt={`Thumbnail ${i + 1}`} className="h-full w-full object-cover" /></div></SwiperSlide>)}</Swiper>}
            </div>
            <div className="flex w-full flex-col justify-center p-7 pt-3 md:w-2/5 md:p-12">
              <p className="mb-3 text-[11px] font-semibold tracking-[0.24em] uppercase text-jc-rose">{selected.length}{selected.length === 'Wedding' ? ' dress' : ' dresses'}</p>
              <h2 className="font-serif text-4xl leading-none md:text-5xl">{selected.name}</h2>
              <p className="mt-3 text-2xl font-medium text-jc-rose">{selected.price}</p>
              {selected.style && <p className="mt-4 text-xs tracking-[0.16em] uppercase text-jc-charcoal/50">{selected.style}</p>}
              <p className="mt-5 leading-relaxed text-jc-charcoal/70">{selected.desc}</p>
              <p className="mb-3 mt-7 text-[11px] font-semibold tracking-[0.2em] uppercase">Available sizes</p>
              <div className="mb-8 flex flex-wrap gap-2">{selected.sizes.map(s => <span key={s} className="grid h-11 min-w-11 place-items-center rounded-full border border-jc-charcoal/20 px-4 text-sm">{s}</span>)}</div>
              <Pill href={wa(`Hi Jaded, I'm interested in renting ${selected.name}.`)}>Book this look <MessageCircle size={16} /></Pill>
            </div>
          </div>
        </div>, document.body)}
    </div>
  )
}
