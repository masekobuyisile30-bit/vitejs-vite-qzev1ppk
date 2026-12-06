export type DressSeed = {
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

export const dressSeeds: DressSeed[] = [
  {
    slug: 'baby-belle',
    name: 'Baby Belle',
    price: 'R2,600',
    length: 'Short',
    sizes: ['S', 'M'],
    images: ['https://res.cloudinary.com/enizzbs6/image/upload/v1795715544/IMG_3723.jpg'],
  },
  {
    slug: 'jadera',
    name: 'Jadèra',
    price: 'R16,000',
    length: 'Wedding',
    sizes: ['S', 'M', 'L'],
    images: [
      'https://res.cloudinary.com/enizzbs6/image/upload/v1795719531/IMG_3704.jpg',
      'https://res.cloudinary.com/enizzbs6/image/upload/v1795719512/f88432f5-33c2-4743-b999-4f34e7d285dd.jpg',
      'https://res.cloudinary.com/enizzbs6/image/upload/v1795719522/IMG_3706.jpg',
    ],
  },
  {
    slug: 'aurelia',
    name: 'Aurelia',
    price: 'R4,500',
    length: 'Long',
    sizes: ['S', 'M'],
    images: [
      'https://res.cloudinary.com/enizzbs6/image/upload/v1795715318/c78fac4a-7451-4b55-969f-f0c3a6cabda7.jpg',
      'https://res.cloudinary.com/enizzbs6/image/upload/v1795713660/7853e1dd-2c99-491a-933b-4564306cbebb.jpg',
      'https://res.cloudinary.com/enizzbs6/image/upload/v1795713893/4aabb06a-a608-400c-92f7-f18a3f42c2b6.jpg',
    ],
  },
  {
    slug: 'bella-elan',
    name: 'Bella Èlan',
    price: 'R5,600',
    length: 'Long',
    sizes: ['XS', 'S'],
    images: ['https://res.cloudinary.com/enizzbs6/image/upload/v1795715766/IMG_3719.jpg'],
  },
  {
    slug: 'black-swan',
    name: 'Black Swan',
    price: 'R4,500',
    length: 'Long',
    sizes: ['M'],
    images: [
      'https://res.cloudinary.com/enizzbs6/image/upload/v1795715929/eacce957-78e8-480c-a76e-201f0f3a974e.jpg',
      'https://res.cloudinary.com/enizzbs6/image/upload/v1795715927/c4038ad4-22be-4513-871f-272039f7aed4.jpg',
    ],
  },
  {
    slug: 'crystale',
    name: 'Crystale',
    price: 'R5,000',
    length: 'Long',
    sizes: ['M', 'L'],
    images: [
      'https://res.cloudinary.com/enizzbs6/image/upload/v1795717237/IMG_3703.jpg',
      'https://res.cloudinary.com/enizzbs6/image/upload/v1795716420/IMG_3701.jpg',
    ],
  },
  {
    slug: 'jade-aurora',
    name: 'Jadè Aurora',
    price: 'R3,000',
    length: 'Long',
    sizes: ['S'],
    images: ['https://res.cloudinary.com/enizzbs6/image/upload/v1795717559/IMG_3698.jpg'],
  },
  {
    slug: 'jade-diamante',
    name: 'Jade Diamantê',
    price: 'R5,000',
    length: 'Long',
    sizes: ['XS'],
    images: [
      'https://res.cloudinary.com/enizzbs6/image/upload/v1795717697/IMG_3643.jpg',
      'https://res.cloudinary.com/enizzbs6/image/upload/v1795717686/IMG_3642_2.jpg',
    ],
  },
  {
    slug: 'jade-eclipse',
    name: 'Jadè Eclipse',
    price: 'R4,000',
    length: 'Long',
    sizes: ['S', 'M'],
    images: ['https://res.cloudinary.com/enizzbs6/image/upload/v1795717790/476529c6-f964-4d1a-b12a-f4fa68c0c1cd.jpg'],
  },
  {
    slug: 'jade-elysee',
    name: 'Jadè Elysèe',
    price: 'R4,800',
    length: 'Long',
    sizes: ['M'],
    images: ['https://res.cloudinary.com/enizzbs6/image/upload/v1795717959/1ecdf012-8253-4029-ab7e-394cf415a8f0.jpg'],
  },
  {
    slug: 'jade-luxe',
    name: 'Jadè Luxe',
    price: 'R5,000',
    length: 'Long',
    sizes: ['XS', 'S'],
    images: [
      'https://res.cloudinary.com/enizzbs6/image/upload/v1795718579/IMG_3708.jpg',
      'https://res.cloudinary.com/enizzbs6/image/upload/v1795718636/IMG_1202.jpg',
    ],
  },
  {
    slug: 'jade-privee',
    name: 'Jadè Privèe',
    price: 'R6,000',
    length: 'Long',
    sizes: ['S', 'M', 'L'],
    images: [
      'https://res.cloudinary.com/enizzbs6/image/upload/v1795718893/c5c2da68-b896-4230-af1f-63a95c175b95.jpg',
      'https://res.cloudinary.com/enizzbs6/image/upload/v1795788788/86d498f3-df4c-4bca-b48d-1cb3257ed942.jpg',
    ],
  },
  {
    slug: 'jade-sienna',
    name: 'Jadè Sienna',
    price: 'R5,000',
    length: 'Long',
    sizes: ['L'],
    images: [
      'https://res.cloudinary.com/enizzbs6/image/upload/v1795719157/8990394a-68ea-4901-b7db-0489bfd38f59.jpg',
      'https://res.cloudinary.com/enizzbs6/image/upload/v1795719132/6fc56ce3-859b-4771-a48d-f4b55e8a85c6.jpg',
      'https://res.cloudinary.com/enizzbs6/image/upload/v1795719197/73a46c13-a16a-478a-afc3-e37fd8ea2c38.jpg',
    ],
  },
  {
    slug: 'jade-solange',
    name: 'Jadè Solange',
    price: 'R4,000',
    length: 'Long',
    sizes: ['XS'],
    style: 'Gold dress, off-shoulder train',
    images: [
      'https://res.cloudinary.com/enizzbs6/image/upload/v1795720495/b785fdaf-38e8-4ffc-ba91-ab272ba94fb2.jpg',
      'https://res.cloudinary.com/enizzbs6/image/upload/v1795720472/6580230a-8b0b-4012-80f6-206a73f4d63d.jpg',
    ],
  },
  {
    slug: 'jaded-obsession',
    name: 'Jaded Obsession',
    price: 'R4,500',
    length: 'Long',
    sizes: ['L', 'XL'],
    images: [
      'https://res.cloudinary.com/enizzbs6/image/upload/v1795719321/f0215299-f85b-4b0b-9e2c-9a346d00ab80.jpg',
      'https://res.cloudinary.com/enizzbs6/image/upload/v1795719335/02acf4b8-5574-4000-afad-f4c8898b84fc.jpg',
    ],
  },
  {
    slug: 'jaderesa',
    name: 'Jadèresa',
    price: 'R6,000',
    length: 'Long',
    sizes: ['S', 'M'],
    images: [
      'https://res.cloudinary.com/enizzbs6/image/upload/v1795719621/1889dc9b-e1d3-4293-adea-ccf81c6a4bc4.jpg',
      'https://res.cloudinary.com/enizzbs6/image/upload/v1795719612/a424431d-d5fc-4f90-97b7-b150596b5960.jpg',
    ],
  },
  {
    slug: 'la-maison-de-jade',
    name: 'La Maison de Jadè',
    price: 'R5,000',
    length: 'Long',
    sizes: ['XS'],
    images: [
      'https://res.cloudinary.com/enizzbs6/image/upload/v1795719791/b3070092-902e-4229-87c0-a0df190c9ad8.jpg',
      'https://res.cloudinary.com/enizzbs6/image/upload/v1795719780/ef554fbe-60e0-4041-93da-3976a1f0f3a0.jpg',
      'https://res.cloudinary.com/enizzbs6/image/upload/v1795719770/e5b88b26-7f54-499e-9798-ea37a085dc2d.jpg',
    ],
  },
  {
    slug: 'luna-bleu',
    name: 'Luna Bleu',
    price: 'R5,000',
    length: 'Long',
    sizes: ['S', 'M'],
    images: ['https://res.cloudinary.com/enizzbs6/image/upload/v1795719870/IMG_3722.jpg'],
  },
  {
    slug: 'maison-jade',
    name: 'Maison Jadè',
    price: 'R4,000',
    length: 'Long',
    sizes: ['S'],
    images: [
      'https://res.cloudinary.com/enizzbs6/image/upload/v1795720032/IMG_3713.jpg',
      'https://res.cloudinary.com/enizzbs6/image/upload/v1795720017/IMG_3712.jpg',
    ],
  },
  {
    slug: 'princess-diana',
    name: 'Princess Diana',
    price: 'R3,000',
    length: 'Long',
    sizes: ['S'],
    style: 'Green dress',
    images: [
      'https://res.cloudinary.com/enizzbs6/image/upload/v1795720182/IMG_3720.jpg',
      'https://res.cloudinary.com/enizzbs6/image/upload/v1795720174/IMG_3721.jpg',
    ],
  },
  {
    slug: 'princess-valentina',
    name: 'Princess Valentina',
    price: 'R4,000',
    length: 'Long',
    sizes: ['S', 'M'],
    images: [
      'https://res.cloudinary.com/enizzbs6/image/upload/v1795720323/IMG_3650.jpg',
      'https://res.cloudinary.com/enizzbs6/image/upload/v1795720322/IMG_3649.jpg',
    ],
  },
  {
    slug: 'royal-swan',
    name: 'Royal Swan',
    price: 'R5,000',
    length: 'Long',
    sizes: ['XS', 'S'],
    images: [
      'https://res.cloudinary.com/enizzbs6/image/upload/v1795712339/IMG_3652.jpg',
      'https://res.cloudinary.com/enizzbs6/image/upload/v1795712106/IMG_3651.jpg',
      'https://res.cloudinary.com/enizzbs6/image/upload/v1795712073/1887cbaa-5d78-44ae-ada7-c3464762176e.jpg',
    ],
  },
  {
    slug: 'scarlett-white',
    name: 'Scarlett White',
    price: 'R4,000',
    length: 'Long',
    sizes: ['M'],
    images: [
      'https://res.cloudinary.com/enizzbs6/image/upload/v1795710709/709232f1-c146-4f95-8242-a016ceb60d54.jpg',
      'https://res.cloudinary.com/enizzbs6/image/upload/v1795710697/7fa9b239-d759-4c06-87b7-add932c0055b.jpg',
    ],
  },
  {
    slug: 'scarlett-empress',
    name: 'Scarlett Empress',
    price: 'R5,000',
    length: 'Long',
    sizes: ['M'],
    images: ['https://res.cloudinary.com/enizzbs6/image/upload/v1795788955/IMG_1251.jpg'],
  },
  {
    slug: 'velvet-amour',
    name: 'Velvet Amour',
    price: 'R4,500',
    length: 'Long',
    sizes: ['M'],
    images: ['https://res.cloudinary.com/enizzbs6/image/upload/v1795710399/IMG_3700.jpg'],
  },
  {
    slug: 'vivienna',
    name: 'Vivienna',
    price: 'R3,000',
    length: 'Long',
    sizes: ['M'],
    images: ['https://res.cloudinary.com/enizzbs6/image/upload/v1795720650/b32be5f7-6683-49d1-afb8-d174d35fdede.jpg'],
  },
]

const DEFAULT_DESC = 'A beautiful silhouette crafted for an unforgettable moment.'
const DEFAULT_GLOWS = ['shadow-[#FDE8E9]/60', 'shadow-[#F3E8FF]/60', 'shadow-jc-rose/50']

const buildDress = (seed: DressSeed, index: number) => ({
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
})

export const dresses = dressSeeds.map(buildDress)
export type Dress = (typeof dresses)[number]
