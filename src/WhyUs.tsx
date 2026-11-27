import { ShieldCheck, Heart, Gem, Scissors } from 'lucide-react'

type Props = {
  currentPage: string
  navigateTo: (page: 'dresses') => void
}

export default function WhyUsSection({ currentPage, navigateTo }: Props) {
  return (
    <>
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
                <p>
                  Jaded was born from a simple observation: finding the perfect dress for a significant event shouldn't be stressful, and you shouldn't have to wear the same dress as someone else. We curate a collection of high-quality, elegant gowns that make you feel like the best version of yourself, without the pressure of buying something you'll only wear once.
                </p>
              </section>

              <section>
                <h2 className="font-serif text-xl md:text-2xl text-jc-charcoal mb-3 md:mb-4">The Bespoke Atelier</h2>
                <p>
                  For those who want something entirely their own, our Bespoke Atelier offers custom-made dresses. We work closely with you to understand your vision, select the finest fabrics, and craft a piece that fits you perfectly in both style and silhouette. From the first sketch to the final fitting, we bring your dream dress to life.
                </p>
              </section>

              <section>
                <h2 className="font-serif text-xl md:text-2xl text-jc-charcoal mb-3 md:mb-4">Our Commitment to You</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 mt-4 md:mt-6">
                  {[
                    {
                      icon: <ShieldCheck className="text-jc-rose mb-3" size={24} />,
                      title: 'Quality Assurance',
                      desc: 'Every gown is meticulously inspected and professionally cleaned before it reaches you.',
                    },
                    {
                      icon: <Heart className="text-jc-rose mb-3" size={24} />,
                      title: 'Personal Service',
                      desc: 'We offer private fittings and styling advice to ensure you feel confident and beautiful.',
                    },
                    {
                      icon: <Gem className="text-jc-rose mb-3" size={24} />,
                      title: 'Exclusive Curation',
                      desc: "Our collection is carefully selected to offer unique, high-end designs you won't find elsewhere.",
                    },
                    {
                      icon: <Scissors className="text-jc-rose mb-3" size={24} />,
                      title: 'Custom Design',
                      desc: 'Our bespoke service allows you to commission a dress that is uniquely tailored to your vision.',
                    },
                  ].map((feature, index) => (
                    <div key={index} className="bg-jc-ivory p-5 md:p-6 border border-jc-rose/10 transition-all duration-300 hover:shadow-md">
                      {feature.icon}
                      <h3 className="font-medium text-jc-charcoal mb-2">{feature.title}</h3>
                      <p className="text-sm">{feature.desc}</p>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            <div className="mt-12 md:mt-16 text-center">
              <button
                onClick={() => navigateTo('dresses')}
                className="bg-jc-rose text-white px-8 py-4 rounded-full text-xs font-bold tracking-widest uppercase hover:bg-[#C28F8F] transition-all duration-300 shadow-lg"
              >
                Explore the Collection
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}