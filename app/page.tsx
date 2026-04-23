import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import PricingCard from '@/components/PricingCard'
import { PLANS } from '@/lib/razorpay'

// ── FAQ accordion — client island ────────────────────────────────────────────
import FAQSection from '@/components/FAQSection'

export default function HomePage() {
  return (
    <>
      <Navbar />

      <main className="pt-16">
        {/* ── HERO ──────────────────────────────────────────────────────────── */}
        <section className="relative min-h-[90vh] flex flex-col items-center justify-center text-center px-4 py-24 overflow-hidden">
          {/* Background glow */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,#7c5aff18,transparent)] pointer-events-none" />

          <div className="relative max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-[#111118] border border-[#26262f] rounded-full px-4 py-1.5 text-xs text-[#9b98b8] mb-6">
              🔒 Resume never leaves your device · 100% local AI
            </div>

            <h1 className="text-5xl md:text-6xl font-bold leading-tight tracking-tight mb-6 text-[#f0effe]">
              Stop guessing.{' '}
              <span className="text-[#7c5aff]">Know exactly where</span>
              <br />
              your resume stands before you apply.
            </h1>

            <p className="text-lg text-[#9b98b8] max-w-2xl mx-auto mb-10 leading-relaxed">
              Job Tracker Pro scores your resume against any JD using real ATS simulation + Neural AI.
              Works on LinkedIn, Naukri, Greenhouse, and 40+ job boards.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a
                href="CHROME_WEB_STORE_URL_PLACEHOLDER"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#7c5aff] hover:bg-[#9b7dff] text-white font-semibold px-8 py-3.5 rounded-xl transition-all shadow-[0_0_30px_#7c5aff33] text-base"
              >
                Install Free — Chrome Extension
              </a>
              <Link
                href="#pricing"
                className="text-[#9b98b8] hover:text-white transition-colors text-base"
              >
                See pricing ↓
              </Link>
            </div>
          </div>
        </section>

        {/* ── PROBLEM ───────────────────────────────────────────────────────── */}
        <section className="py-20 px-4 bg-[#111118]">
          <div className="max-w-5xl mx-auto">
            <p className="text-center text-xs font-bold uppercase tracking-widest text-[#7c5aff] mb-4">
              The Problem
            </p>
            <h2 className="text-3xl font-bold text-center mb-12 text-[#f0effe]">
              Why most applications never get a reply
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  icon: '🤖',
                  title: 'ATS rejects you before a human sees your resume',
                  desc:  'Most job boards use software filters that automatically screen out resumes that don\'t match the right keywords and format.',
                },
                {
                  icon: '🔍',
                  title: "You don't know what skills are missing",
                  desc:  'Every JD wants something different. Without a score, you\'re guessing what to highlight — and usually guessing wrong.',
                },
                {
                  icon: '📄',
                  title: "You're applying the same resume everywhere",
                  desc:  'And wondering why there\'s silence. One resume rarely fits all. The gap between your resume and the JD is costing you interviews.',
                },
              ].map((card) => (
                <div
                  key={card.title}
                  className="bg-[#0a0a0f] border border-[#26262f] rounded-2xl p-6"
                >
                  <div className="text-3xl mb-4">{card.icon}</div>
                  <h3 className="font-semibold text-[#f0effe] mb-2">{card.title}</h3>
                  <p className="text-sm text-[#9b98b8] leading-relaxed">{card.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── HOW IT WORKS ──────────────────────────────────────────────────── */}
        <section className="py-20 px-4">
          <div className="max-w-4xl mx-auto">
            <p className="text-center text-xs font-bold uppercase tracking-widest text-[#7c5aff] mb-4">
              How It Works
            </p>
            <h2 className="text-3xl font-bold text-center mb-14 text-[#f0effe]">
              From job posting to score in seconds
            </h2>
            <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { step: '1', icon: '🌐', text: 'Open any job posting' },
                { step: '2', icon: '🖱️', text: 'Click the extension icon — details auto-fill' },
                { step: '3', icon: '📊', text: 'See ATS Score + Recruiter Confidence instantly' },
                { step: '4', icon: '✅', text: 'Know what to fix before you apply' },
              ].map((item) => (
                <div key={item.step} className="flex flex-col items-center text-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#1a1530] border border-[#2d2550] flex items-center justify-center text-2xl">
                    {item.icon}
                  </div>
                  <div className="w-6 h-6 rounded-full bg-[#7c5aff] text-white text-xs font-bold flex items-center justify-center">
                    {item.step}
                  </div>
                  <p className="text-sm text-[#9b98b8]">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── FEATURES ──────────────────────────────────────────────────────── */}
        <section className="py-20 px-4 bg-[#111118]">
          <div className="max-w-4xl mx-auto">
            <p className="text-center text-xs font-bold uppercase tracking-widest text-[#7c5aff] mb-4">
              Features
            </p>
            <h2 className="text-3xl font-bold text-center mb-12 text-[#f0effe]">
              Everything you need to land more interviews
            </h2>
            <div className="grid sm:grid-cols-2 gap-5">
              {[
                {
                  icon: '🤖',
                  title: 'Neural AI Scoring',
                  desc:  'Jina embeddings, runs in your browser, no API key needed.',
                },
                {
                  icon: '📊',
                  title: '5-Layer ATS Simulation',
                  desc:  'Keywords, semantic match, title, years of experience, and education.',
                },
                {
                  icon: '👁',
                  title: 'Recruiter Confidence Score',
                  desc:  'Must-have vs nice-to-have with confidence % on every skill.',
                },
                {
                  icon: '📄',
                  title: 'Smart PDF Upload',
                  desc:  'Works with Word, Google Docs exports — no reformatting needed.',
                },
                {
                  icon: '📋',
                  title: 'Google Sheets Sync',
                  desc:  'Auto-logs every application with score, JD, and status.',
                },
                {
                  icon: '🌐',
                  title: '40+ Job Boards',
                  desc:  'LinkedIn, Naukri, Greenhouse, Lever, Workday, and many more.',
                },
              ].map((f) => (
                <div
                  key={f.title}
                  className="flex gap-4 bg-[#0a0a0f] border border-[#26262f] rounded-2xl p-5"
                >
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

        {/* ── PRICING ───────────────────────────────────────────────────────── */}
        <section id="pricing" className="py-20 px-4">
          <div className="max-w-5xl mx-auto">
            <p className="text-center text-xs font-bold uppercase tracking-widest text-[#7c5aff] mb-4">
              Pricing
            </p>
            <h2 className="text-3xl font-bold text-center mb-4 text-[#f0effe]">
              Simple, transparent pricing
            </h2>
            <p className="text-[#9b98b8] text-center mb-12">
              Pay once or subscribe. Cancel anytime. No key required — just sign in with Google.
            </p>

            <div className="grid md:grid-cols-3 gap-6 mb-6">
              <PricingCard
                planKey="free"
                name="Free"
                displayPrice="₹0"
                period="forever"
                savings={null}
                isPopular={false}
                features={[
                  { text: 'Job auto-extraction (40+ boards)', included: true },
                  { text: 'Basic ATS score (TF-IDF)', included: true },
                  { text: 'Google Sheets sync', included: true },
                  { text: 'Neural AI scoring', included: false },
                  { text: 'Recruiter Confidence tab', included: false },
                  { text: 'PDF resume upload', included: false },
                ]}
              />
              <PricingCard
                planKey="monthly"
                name={PLANS.monthly.name}
                displayPrice={PLANS.monthly.displayPrice}
                period={PLANS.monthly.period}
                savings={PLANS.monthly.savings}
                isPopular={false}
                features={[
                  { text: 'Everything in Free', included: true },
                  { text: 'Neural AI scoring', included: true },
                  { text: 'Recruiter Confidence Score', included: true },
                  { text: 'Must-have vs nice-to-have skills', included: true },
                  { text: 'Confidence % on every skill', included: true },
                  { text: 'PDF resume upload', included: true },
                  { text: 'All future updates', included: true },
                ]}
              />
              <PricingCard
                planKey="annual"
                name={PLANS.annual.name}
                displayPrice={PLANS.annual.displayPrice}
                period={PLANS.annual.period}
                savings={PLANS.annual.savings}
                isPopular={true}
                features={[
                  { text: 'Everything in Monthly', included: true },
                  { text: 'Save ₹2,000 vs monthly', included: true },
                  { text: 'Priority support', included: true },
                  { text: 'All future updates', included: true },
                ]}
              />
            </div>

            {/* Lifetime below the 3 cards */}
            <div className="max-w-sm mx-auto">
              <PricingCard
                planKey="lifetime"
                name={PLANS.lifetime.name}
                displayPrice={PLANS.lifetime.displayPrice}
                period={PLANS.lifetime.period}
                savings={PLANS.lifetime.savings}
                isPopular={false}
                features={[
                  { text: 'Everything, forever', included: true },
                  { text: 'No recurring charges', included: true },
                  { text: 'All future updates', included: true },
                ]}
              />
            </div>

            <p className="text-center text-[#55526e] text-sm mt-8">
              Payments processed by Razorpay. UPI, cards, netbanking, and wallets accepted.
            </p>
          </div>
        </section>

        {/* ── FAQ ───────────────────────────────────────────────────────────── */}
        <FAQSection />

      </main>

      <Footer />
    </>
  )
}
