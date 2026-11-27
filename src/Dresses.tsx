import type { Dress } from './dresses'

type DressFilter = 'All' | 'Short' | 'Long' | 'Wedding'

type Props = {
  currentPage: string
  filteredDresses: Dress[]
  dressFilter: DressFilter
  setDressFilter: (filter: DressFilter) => void
  openProduct: (dress: Dress) => void
}

export default function DressesSection({
  currentPage,
  filteredDresses,
  dressFilter,
  setDressFilter,
  openProduct,
}: Props) {
  return (
    <>
      {currentPage === 'dresses' && (
        <div className="pt-24 md:pt-32 pb-16 md:pb-24 min-h-screen bg-jc-ivory page-transition">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-10 md:mb-16">
              <h1 className="font-serif text-3xl sm:text-4xl md:text-6xl text-jc-charcoal mb-3 md:mb-4">
                The Collection
              </h1>
              <p className="text-jc-charcoal/50 text-xs md:text-sm tracking-widest uppercase">
                Find your perfect silhouette
              </p>
            </div>

            <div className="flex justify-center flex-wrap gap-5 md:gap-8 text-xs font-bold tracking-widest uppercase mb-10 md:mb-14">
              {(['All', 'Short', 'Long', 'Wedding'] as DressFilter[]).map((filter) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setDressFilter(filter)}
                  className={`pb-2 border-b-2 transition-all duration-300 ${
                    dressFilter === filter
                      ? 'border-jc-rose text-jc-rose'
                      : 'border-transparent text-jc-charcoal/40 hover:text-jc-charcoal'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-3 sm:gap-x-6 gap-y-6 sm:gap-y-12">
              {filteredDresses.map((dress) => (
                <div
                  key={dress.id}
                  className={`group cursor-pointer p-2 sm:p-4 bg-white shadow-lg hover:shadow-2xl transition-all duration-500 ${dress.glow}`}
                  onClick={() => openProduct(dress)}
                >
                  <div className="relative aspect-[3/4] overflow-hidden mb-2 sm:mb-4">
                    <img
                      src={dress.images[0]}
                      alt={dress.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="text-center">
                    <h3 className="font-serif text-sm sm:text-lg text-jc-charcoal leading-tight">
                      {dress.name}
                    </h3>
                    <p className="text-jc-rose font-medium mt-1 text-xs sm:text-base">{dress.price}</p>
                    <p className="text-jc-charcoal/40 text-[10px] sm:text-xs mt-1">
                      {dress.sizes.join(' / ')}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {filteredDresses.length === 0 && (
              <p className="text-center text-jc-charcoal/50 mt-10">
                No dresses found in this category yet.
              </p>
            )}
          </div>
        </div>
      )}
    </>
  )
}
