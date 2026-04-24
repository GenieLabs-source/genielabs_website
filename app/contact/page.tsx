import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function ContactPage() {
  return (
    <div style={{ background: '#eef3ff' }}>
      <Navbar light />
      <main className="pt-16 min-h-screen px-4 py-24">
        <div className="max-w-xl mx-auto">
          <p className="text-xs font-bold uppercase tracking-widest mb-4 text-center" style={{ color: '#2a4dbf' }}>Get in touch</p>
          <h1 className="text-4xl font-bold mb-4 text-center" style={{ color: '#0d1b4b' }}>Contact Us</h1>
          <p className="text-center mb-12" style={{ color: '#4a5a8a' }}>Have a question, bug report, or feature request? We read every message.</p>

          <form className="flex flex-col gap-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium" style={{ color: '#3a4f7a' }}>Name</label>
                <input
                  type="text"
                  placeholder="Your name"
                  className="rounded-xl px-4 py-2.5 text-sm focus:outline-none"
                  style={{ background: '#ffffff', border: '1.5px solid #c8d8ff', color: '#0d1b4b' }}
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium" style={{ color: '#3a4f7a' }}>Email</label>
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="rounded-xl px-4 py-2.5 text-sm focus:outline-none"
                  style={{ background: '#ffffff', border: '1.5px solid #c8d8ff', color: '#0d1b4b' }}
                />
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium" style={{ color: '#3a4f7a' }}>Subject</label>
              <input
                type="text"
                placeholder="What's this about?"
                className="rounded-xl px-4 py-2.5 text-sm focus:outline-none"
                style={{ background: '#ffffff', border: '1.5px solid #c8d8ff', color: '#0d1b4b' }}
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium" style={{ color: '#3a4f7a' }}>Message</label>
              <textarea
                rows={5}
                placeholder="Tell us more..."
                className="rounded-xl px-4 py-2.5 text-sm focus:outline-none resize-none"
                style={{ background: '#ffffff', border: '1.5px solid #c8d8ff', color: '#0d1b4b' }}
              />
            </div>
            <button
              type="submit"
              className="font-semibold py-3 rounded-xl transition-all text-white"
              style={{ background: '#0d1b4b', boxShadow: '0 4px 20px rgba(13,27,75,0.2)' }}
            >
              Send Message
            </button>
          </form>

          <div className="mt-12 pt-8 text-center" style={{ borderTop: '1px solid #dce8ff' }}>
            <p className="text-sm mb-2" style={{ color: '#4a5a8a' }}>Or email us directly at</p>
            <a href="mailto:support.genielabs@gmail.com" className="font-medium" style={{ color: '#2a4dbf' }}>
              support.genielabs@gmail.com
            </a>
          </div>
        </div>
      </main>
      <Footer light />
    </div>
  )
}
