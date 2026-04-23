import Link from 'next/link'
import Image from 'next/image'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function JobGeniePage() {
  return (
    <>
      <Navbar />
      <main className="pt-16">

        {/* ── HERO ── */}
        <section className="relative py-24 px-4 text-center overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,#7c5aff18,transparent)] pointer-events-none" />
          <div className="relative max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-[#111118] border border-[#26262f] rounded-full px-4 py-1.5 text-xs text-[#9b98b8] mb-6">
              🧞 Job Genie · Free Chrome Extension
            </div>
            <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6 text-[#f0effe]">
              Get ATS Score —<br />
              <span className="text-[#7c5aff]">Compare Resume to Job in Real Time</span>
            </h1>
            <p className="text-lg text-[#9b98b8] max-w-2xl mx-auto mb-10">
              Your ATS score appears instantly on 40+ job portals — no leaving, no waiting.
            </p>
            <a
              href="https://chrome.google.com/webstore"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-[#7c5aff] hover:bg-[#9b7dff] text-white font-semibold px-8 py-3.5 rounded-xl transition-all shadow-[0_0_30px_#7c5aff33]"
            >
              Install Free — Chrome Extension
            </a>
          </div>
        </section>

        {/* ── BANNER 1 ── */}
        <div className="px-4 py-4 bg-[#111118]">
          <div className="max-w-5xl mx-auto rounded-2xl overflow-hidden">
            <Image src="/banner-1.png" alt="ATS Score feature" width={1280} height={640} className="w-full" />
          </div>
        </div>

        {/* ── FEATURES ── */}
        <section className="py-20 px-4">
          <div className="max-w-4xl mx-auto">
            <p className="text-center text-xs font-bold uppercase tracking-widest text-[#7c5aff] mb-4">Features</p>
            <h2 className="text-3xl font-bold text-center mb-12 text-[#f0effe]">Everything in one extension</h2>
            <div className="grid sm:grid-cols-2 gap-5">
              {[
                { icon: '🤖', title: 'Neural AI Scoring', desc: 'Jina embeddings run in your browser — no API key, no data sent to any server.' },
                { icon: '📊', title: '5-Layer ATS Simulation', desc: 'Keywords, semantic match, title, years of experience, and education — scored separately.' },
                { icon: '👁', title: 'Recruiter Confidence Score', desc: 'See must-have vs nice-to-have skills with confidence % on each one.' },
                { icon: '📄', title: 'Smart PDF Upload', desc: 'Works with Word and Google Docs exports. No reformatting needed.' },
                { icon: '📋', title: 'Google Sheets Sync', desc: 'Auto-logs every application with score, JD, and status in one click.' },
                { icon: '🌐', title: '40+ Job Boards', desc: 'LinkedIn, Naukri, Greenhouse, Lever, Workday, Wellfound, and many more.' },
              ].map((f) => (
                <div key={f.title} className="flex gap-4 bg-[#0a0a0f] border border-[#26262f] rounded-2xl p-5">
                  <span className="text-2xl flex-shrink-0">{f.icon}</span>
                  <div>
                    <h3 className="font-semibold text-[#f0effe] mb-1">{f.title}</h3>
                    <p className="text-sm text-[#9b98b8]">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── BANNER 2 ── */}
        <div className="px-4 py-4 bg-[#111118]">
          <div className="max-w-5xl mx-auto rounded-2xl overflow-hidden">
            <Image src="/banner-2.png" alt="Track applications" width={1280} height={640} className="w-full" />
          </div>
        </div>

        {/* ── HOW IT WORKS ── */}
        <section className="py-20 px-4">
          <div className="max-w-4xl mx-auto">
            <p className="text-center text-xs font-bold uppercase tracking-widest text-[#7c5aff] mb-4">How It Works</p>
            <h2 className="text-3xl font-bold text-center mb-14 text-[#f0effe]">From job posting to score in seconds</h2>
            <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { step: '1', icon: '🌐', text: 'Open any job posting' },
                { step: '2', icon: '🖱️', text: 'Click the extension — details auto-fill' },
                { step: '3', icon: '📊', text: 'See ATS Score + Recruiter Confidence' },
                { step: '4', icon: '✅', text: 'Know what to fix before applying' },
              ].map((item) => (
                <div key={item.step} className="flex flex-col items-center text-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#1a1530] border border-[#2d2550] flex items-center justify-center text-2xl">{item.icon}</div>
                  <div className="w-6 h-6 rounded-full bg-[#7c5aff] text-white text-xs font-bold flex items-center justify-center">{item.step}</div>
                  <p className="text-sm text-[#9b98b8]">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── BANNER 3 + 4 ── */}
        <div className="px-4 py-4 bg-[#111118] flex flex-col gap-4">
          <div className="max-w-5xl mx-auto w-full rounded-2xl overflow-hidden">
            <Image src="/banner-3.png" alt="ATS logic" width={1280} height={640} className="w-full" />
          </div>
          <div className="max-w-5xl mx-auto w-full rounded-2xl overflow-hidden">
            <Image src="/banner-4.png" alt="Recruiter confidence" width={1280} height={640} className="w-full" />
          </div>
        </div>

        {/* ── BANNER 5 ── */}
        <div className="px-4 py-4">
          <div className="max-w-5xl mx-auto rounded-2xl overflow-hidden">
            <Image src="/banner-5.png" alt="Job Genie in action" width={1280} height={640} className="w-full" />
          </div>
        </div>

        {/* ── CTA ── */}
        <section className="py-20 px-4 bg-[#111118] text-center">
          <h2 className="text-3xl font-bold mb-4 text-[#f0effe]">Start free. No signup needed.</h2>
          <p className="text-[#9b98b8] mb-8 max-w-md mx-auto">Install the extension and get your first ATS score in under 60 seconds.</p>
          <a
            href="https://chrome.google.com/webstore"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-[#7c5aff] hover:bg-[#9b7dff] text-white font-semibold px-8 py-3.5 rounded-xl transition-all shadow-[0_0_30px_#7c5aff33]"
          >
            Install Job Genie Free →
          </a>
        </section>

      </main>
      <Footer />
    </>
  )
}
