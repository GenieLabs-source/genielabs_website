import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function LeadGeniePage() {
  return (
    <>
      <Navbar />
      <main className="pt-16 min-h-screen flex flex-col items-center justify-center text-center px-4">
        <div className="text-6xl mb-6">📈</div>
        <div className="inline-flex items-center gap-2 bg-[#111118] border border-[#26262f] rounded-full px-4 py-1.5 text-xs text-[#9b98b8] mb-6">
          Coming Soon
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-[#f0effe] mb-4">Lead Genie</h1>
        <p className="text-lg text-[#9b98b8] max-w-xl mx-auto mb-10">
          AI-powered lead generation and enrichment. Find the right people, at the right companies — without leaving your browser.
        </p>
        <form className="flex gap-3 w-full max-w-md">
          <input
            type="email"
            placeholder="your@email.com"
            className="flex-1 bg-[#111118] border border-[#26262f] rounded-xl px-4 py-2.5 text-sm text-white placeholder-[#55526e] focus:outline-none focus:border-[#7c5aff]"
          />
          <button
            type="submit"
            className="bg-[#7c5aff] hover:bg-[#9b7dff] text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-all"
          >
            Notify me
          </button>
        </form>
      </main>
      <Footer />
    </>
  )
}
