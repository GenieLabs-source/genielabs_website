import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="pt-16 min-h-screen px-4 py-24">
        <div className="max-w-xl mx-auto">
          <p className="text-xs font-bold uppercase tracking-widest text-[#7c5aff] mb-4 text-center">Get in touch</p>
          <h1 className="text-4xl font-bold text-[#f0effe] mb-4 text-center">Contact Us</h1>
          <p className="text-[#9b98b8] text-center mb-12">Have a question, bug report, or feature request? We read every message.</p>

          <form className="flex flex-col gap-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-sm text-[#9b98b8]">Name</label>
                <input type="text" placeholder="Your name" className="bg-[#111118] border border-[#26262f] rounded-xl px-4 py-2.5 text-sm text-white placeholder-[#55526e] focus:outline-none focus:border-[#7c5aff]" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-sm text-[#9b98b8]">Email</label>
                <input type="email" placeholder="your@email.com" className="bg-[#111118] border border-[#26262f] rounded-xl px-4 py-2.5 text-sm text-white placeholder-[#55526e] focus:outline-none focus:border-[#7c5aff]" />
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-sm text-[#9b98b8]">Subject</label>
              <input type="text" placeholder="What's this about?" className="bg-[#111118] border border-[#26262f] rounded-xl px-4 py-2.5 text-sm text-white placeholder-[#55526e] focus:outline-none focus:border-[#7c5aff]" />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-sm text-[#9b98b8]">Message</label>
              <textarea rows={5} placeholder="Tell us more..." className="bg-[#111118] border border-[#26262f] rounded-xl px-4 py-2.5 text-sm text-white placeholder-[#55526e] focus:outline-none focus:border-[#7c5aff] resize-none" />
            </div>
            <button type="submit" className="bg-[#7c5aff] hover:bg-[#9b7dff] text-white font-semibold py-3 rounded-xl transition-all shadow-[0_0_30px_#7c5aff33]">
              Send Message
            </button>
          </form>

          <div className="mt-12 pt-8 border-t border-[#26262f] text-center">
            <p className="text-sm text-[#9b98b8]">Or email us directly at</p>
            <a href="mailto:support.genielabs@gmail.com" className="text-[#7c5aff] hover:text-[#9b7dff] font-medium">
              support.genielabs@gmail.com
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
