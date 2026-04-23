import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import BannerSlider from '@/components/BannerSlider'

export default function HomePage() {
  return (
    <div style={{ background: '#eef3ff' }}>
      <Navbar light />
      <main className="pt-16">

        {/* ── HERO ── */}
        <section style={{ background: 'linear-gradient(160deg, #e8f0ff 0%, #f0f5ff 100%)' }}
          className="relative min-h-[80vh] flex flex-col items-center justify-center text-center px-4 py-24">
          <div className="relative max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs mb-6"
              style={{ background: 'rgba(255,255,255,0.7)', border: '1px solid #c8d8ff', color: '#3a5aad' }}>
              🧞 Chrome Extension · Free to install · No signup needed
            </div>
            <h1 className="text-5xl md:text-6xl font-bold leading-tight tracking-tight mb-6" style={{ color: '#0d1b4b' }}>
              Stop guessing.{' '}
              <span style={{ color: '#2a4dbf' }}>Know exactly where</span>
              <br />your resume stands before you apply.
            </h1>
            <p className="text-lg max-w-2xl mx-auto mb-10 leading-relaxed" style={{ color: '#4a5a8a' }}>
              Job Genie scores your resume against any JD using real ATS simulation + Neural AI.
              Works on LinkedIn, Naukri, Greenhouse, and 40+ job boards.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a href="https://chrome.google.com/webstore" target="_blank" rel="noopener noreferrer"
                className="font-semibold px-8 py-3.5 rounded-xl transition-all text-base text-white"
                style={{ background: '#0d1b4b', boxShadow: '0 4px 20px rgba(13,27,75,0.25)' }}>
                Install Free — Chrome Extension
              </a>
              <Link href="/products/job-genie" className="font-medium transition-colors text-base" style={{ color: '#2a4dbf' }}>
                Learn more →
              </Link>
            </div>
          </div>
        </section>

        {/* ── BANNER SLIDER ── */}
        <section style={{ background: '#f5f8ff' }} className="px-4 py-12">
          <div className="max-w-5xl mx-auto">
            <BannerSlider />
          </div>
        </section>

        {/* ── PROBLEM ── */}
        <section style={{ background: '#ffffff' }} className="py-20 px-4">
          <div className="max-w-5xl mx-auto">
            <p className="text-center text-xs font-bold uppercase tracking-widest mb-4" style={{ color: '#2a4dbf' }}>The Problem</p>
            <h2 className="text-3xl font-bold text-center mb-12" style={{ color: '#0d1b4b' }}>Why most applications never get a reply</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { icon: '🤖', title: 'ATS rejects you before a human sees your resume', desc: 'Most job boards use software filters that screen out resumes that don\'t match the right keywords.' },
                { icon: '🔍', title: "You don't know what skills are missing", desc: 'Every JD wants something different. Without a score, you\'re guessing what to highlight.' },
                { icon: '📄', title: "You're applying the same resume everywhere", desc: 'One resume rarely fits all. The gap between your resume and the JD is costing you interviews.' },
              ].map((card) => (
                <div key={card.title} className="rounded-2xl p-6" style={{ background: '#f5f8ff', border: '1px solid #dce8ff' }}>
                  <div className="text-3xl mb-4">{card.icon}</div>
                  <h3 className="font-semibold mb-2" style={{ color: '#0d1b4b' }}>{card.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: '#4a5a8a' }}>{card.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── FEATURES ── */}
        <section style={{ background: '#eef3ff' }} className="py-20 px-4">
          <div className="max-w-4xl mx-auto">
            <p className="text-center text-xs font-bold uppercase tracking-widest mb-4" style={{ color: '#2a4dbf' }}>Features</p>
            <h2 className="text-3xl font-bold text-center mb-12" style={{ color: '#0d1b4b' }}>Everything you need to land more interviews</h2>
            <div className="grid sm:grid-cols-2 gap-5">
              {[
                { icon: '🤖', title: 'Neural AI Scoring', desc: 'Jina embeddings run in your browser — no API key, no data sent.' },
                { icon: '📊', title: '5-Layer ATS Simulation', desc: 'Keywords, semantic match, title, years of experience, and education.' },
                { icon: '👁', title: 'Recruiter Confidence Score', desc: 'Must-have vs nice-to-have with confidence % on every skill.' },
                { icon: '📄', title: 'Smart PDF Upload', desc: 'Works with Word and Google Docs exports — no reformatting needed.' },
                { icon: '📋', title: 'Google Sheets Sync', desc: 'Auto-logs every application with score, JD, and status in one click.' },
                { icon: '🌐', title: '40+ Job Boards', desc: 'LinkedIn, Naukri, Greenhouse, Lever, Workday, and many more.' },
              ].map((f) => (
                <div key={f.title} className="flex gap-4 rounded-2xl p-5" style={{ background: '#ffffff', border: '1px solid #dce8ff' }}>
                  <span className="text-2xl flex-shrink-0">{f.icon}</span>
                  <div>
                    <h3 className="font-semibold mb-1" style={{ color: '#0d1b4b' }}>{f.title}</h3>
                    <p className="text-sm" style={{ color: '#4a5a8a' }}>{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── HOW IT WORKS ── */}
        <section style={{ background: '#ffffff' }} className="py-20 px-4">
          <div className="max-w-4xl mx-auto">
            <p className="text-center text-xs font-bold uppercase tracking-widest mb-4" style={{ color: '#2a4dbf' }}>How It Works</p>
            <h2 className="text-3xl font-bold text-center mb-14" style={{ color: '#0d1b4b' }}>From job posting to score in seconds</h2>
            <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { step: '1', icon: '🌐', text: 'Open any job posting' },
                { step: '2', icon: '🖱️', text: 'Click the extension — details auto-fill' },
                { step: '3', icon: '📊', text: 'See ATS Score + Recruiter Confidence' },
                { step: '4', icon: '✅', text: 'Know what to fix before applying' },
              ].map((item) => (
                <div key={item.step} className="flex flex-col items-center text-center gap-3">
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl"
                    style={{ background: '#e8f0ff', border: '1px solid #c8d8ff' }}>{item.icon}</div>
                  <div className="w-6 h-6 rounded-full text-white text-xs font-bold flex items-center justify-center"
                    style={{ background: '#0d1b4b' }}>{item.step}</div>
                  <p className="text-sm" style={{ color: '#4a5a8a' }}>{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section style={{ background: 'linear-gradient(160deg, #e8f0ff 0%, #f0f5ff 100%)' }} className="py-24 px-4 text-center">
          <h2 className="text-3xl font-bold mb-4" style={{ color: '#0d1b4b' }}>Ready to stop guessing?</h2>
          <p className="mb-8 max-w-md mx-auto" style={{ color: '#4a5a8a' }}>Install Job Genie free. No signup, no credit card. Works instantly on 40+ job boards.</p>
          <a href="https://chrome.google.com/webstore" target="_blank" rel="noopener noreferrer"
            className="inline-block font-semibold px-8 py-3.5 rounded-xl transition-all text-white"
            style={{ background: '#0d1b4b', boxShadow: '0 4px 20px rgba(13,27,75,0.25)' }}>
            Install Free — Chrome Extension →
          </a>
        </section>

      </main>
      <Footer light />
    </div>
  )
}
