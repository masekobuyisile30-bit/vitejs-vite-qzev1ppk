import { dressSeeds } from './dresses'

const PORSCHE_911_IMAGES = [
  'https://res.cloudinary.com/enizzbs6/image/upload/v1795721096/8e1f494a-86e0-465c-a6d1-f261d706cedd.jpg',
  'https://res.cloudinary.com/enizzbs6/image/upload/v1795721083/e3e4891f-62c1-4a32-a662-5ab06c7b36ae.jpg',
]

const PORSCHE_CAYENNE_IMAGES = [
  'https://res.cloudinary.com/enizzbs6/image/upload/v1795721208/679c0b5c-b7bd-4802-89c4-bedb027c8ad9.jpg',
  'https://res.cloudinary.com/enizzbs6/image/upload/v1795721204/d0929c0c-3a94-422b-8d91-6c919eeaed60.jpg',
  'https://res.cloudinary.com/enizzbs6/image/upload/v1795721202/d0c11273-cd41-494b-8f4f-8a05945045f2.jpg',
]

export const cars = [
  {
    id: 1,
    name: 'Porsche 911 Carrera',
    price: 'R5,000/day',
    desc: 'Experience pure driving excellence. An unforgettable entrance guaranteed.',
    images: PORSCHE_911_IMAGES,
  },
  {
    id: 2,
    name: 'Porsche Cayenne',
    price: 'R3,500/day',
    desc: 'Luxury meets power. The perfect SUV for a grand arrival.',
    images: PORSCHE_CAYENNE_IMAGES,
  },
]

const excludedGalleryDressSlugs = new Set([
  'vivienna',
  'vivienne',
  'baby-belle',
  'crystale',
  'jaded-obsession',
  'luna-bleu',
  'princess-diana',
  'maison-jade',
  'velvet-amour',
  'jadera',
])

export const galleryImages = dressSeeds
  .filter((dress) => !excludedGalleryDressSlugs.has(dress.slug))
  .map((dress) => ({ name: dress.name, image: dress.images[0] }))
