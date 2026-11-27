import { MessageCircle, Mail, Phone, Send } from 'lucide-react'

type Props = { currentPage: string; WHATSAPP: string }

export default function ContactSection({ currentPage, WHATSAPP }: Props) {
  return (
    <>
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
                <p className="text-sm text-jc-charcoal/50">+27 69 145 3301</p>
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
                <a
                  href={`${WHATSAPP}?text=${encodeURIComponent('Hi Jaded, I would like to leave a message.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-jc-rose text-white px-6 py-3 rounded-full text-xs font-bold tracking-widest uppercase hover:bg-[#C28F8F] transition-all duration-300 shadow-md"
                >
                  <MessageCircle size={16} /> Send via WhatsApp
                </a>
                <a
                  href="mailto:info@jadedcouture.com?subject=Website Enquiry"
                  className="flex items-center justify-center gap-2 border border-jc-rose text-jc-rose px-6 py-3 rounded-full text-xs font-bold tracking-widest uppercase hover:bg-jc-rose hover:text-white transition-all duration-300"
                >
                  <Send size={16} /> Send via Email
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}