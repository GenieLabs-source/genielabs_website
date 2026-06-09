import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import BannerSlider from '@/components/BannerSlider'

function IconMonitor() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="24" height="24">
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <path d="M8 21h8M12 17v4" />
    </svg>
  )
}

function IconClipboard() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="24" height="24">
      <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" />
      <rect x="9" y="3" width="6" height="4" rx="1" />
      <path d="M9 12h6M9 16h4" />
    </svg>
  )
}

function IconBars() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="24" height="24">
      <path d="M18 20V10M12 20V4M6 20v-6" />
    </svg>
  )
}

function IconTag() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="24" height="24">
      <path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z" />
      <line x1="7" y1="7" x2="7.01" y2="7" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  )
}

function IconEye() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="24" height="24">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  )
}

const howSteps = [
  {
    num: '01',
    Icon: IconMonitor,
    title: 'Open any job posting: Job Genie is ready to help',
    desc: 'Browse any job board including LinkedIn, Naukri, Greenhouse, and 40+ others. No setup needed. Job Genie sits quietly in your browser and activates the moment you find a role worth applying for.',
  },
  {
    num: '02',
    Icon: IconClipboard,
    title: 'Job details auto-fill and sync to your personal tracker',
    desc: 'Click the extension once. Job Genie captures the job title, company name, and full description and logs it directly to your Google Sheet. Your data stays on your device with no new dashboard to log into and no manual copy-pasting.',
  },
  {
    num: '03',
    Icon: IconBars,
    title: 'Get your real-time ATS score before you apply',
    desc: 'Our AI model runs a 5-layer check on your resume against the job description, just like applicant tracking systems do. You see your match score instantly, right on the job page, without uploading anything to a server.',
  },
  {
    num: '04',
    Icon: IconTag,
    title: 'Know exactly which keywords will make or break your application',
    desc: 'Job Genie breaks down every skill in the JD into must-have vs. nice-to-have, with a confidence score on each. You know precisely what to add or strengthen in your resume before you hit apply.',
  },
  {
    num: '05',
    Icon: IconEye,
    title: 'See your resume through a recruiter\'s eyes',
    desc: 'Our Recruiter View is built on research into how hiring managers actually scan resumes, using eye-tracking studies, the 6 to 10 second skim rule, and section weighting logic. You see which parts of your resume get attention and which get skipped.',
  },
]

export default function HomePage() {
  return (
    <div style={{ background: '#eef3ff' }}>
      <Navbar light />
      <main className="pt-16">

        {/* ── HERO ── */}
        <section
          style={{ background: 'linear-gradient(160deg, #cfdeff 0%, #dce8ff 100%)' }}
          className="relative min-h-[80vh] flex flex-col items-center justify-center text-center px-4 py-24"
        >
          <div className="relative max-w-4xl mx-auto">
            <div
              className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs mb-6"
              style={{ background: 'rgba(255,255,255,0.75)', border: '1px solid #b8ccff', color: '#3a5aad' }}
            >
              Chrome Extension · Free to install · No signup needed
            </div>
            <h1 className="text-5xl md:text-6xl font-bold leading-tight tracking-tight mb-6" style={{ color: '#0d1b4b' }}>
              Stop Guess-Applying to Jobs.{' '}
             </h1> 
             
            <h2 className="text-4xl md:text-5xl font-bold leading-tight tracking-tight mb-6" style={{ color: '#2a4dbf' }}>
            Know Real Time ATS Score,
            <br /> Auto-track every application.
             </h2> 
            <p className="text-lg max-w-2xl mx-auto mb-10 leading-relaxed" style={{ color: '#3a4f7a' }}>
              Job Genie scores your resume against any job description using real ATS simulation + Neural AI, all in{' '}
              <strong style={{ color: '#0d1b4b' }}>real time</strong>. It also automatically tracks every application
              across LinkedIn, Naukri, Greenhouse, and 40+ job boards, so you always know where you stand.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a
                href="https://chromewebstore.google.com/detail/mkilmdekgbogefinknfealmoddmgkfcg?utm_source=item-share-cb"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold px-8 py-3.5 rounded-xl transition-all text-base text-white"
                style={{ background: '#0d1b4b', boxShadow: '0 4px 20px rgba(13,27,75,0.3)' }}
              >
                Install Chrome Extension
              </a>
              <Link href="/products/job-genie" className="font-medium transition-colors text-base" style={{ color: '#2a4dbf' }}>
                Learn more →
              </Link>
            </div>
          </div>
        </section>

        {/* ── PROBLEM ── */}
        <section style={{ background: '#eef3ff' }} className="py-20 px-4">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-4" style={{ color: '#0d1b4b' }}>
              The Problem
            </h2>
            <p className="text-center text-xl font-semibold mb-4" style={{ color: '#2a4dbf' }}>
              Why most job seekers never hear back
            </p>
            <p className="text-center text-base mb-14 max-w-xl mx-auto" style={{ color: '#4a5a8a' }}>
              The job market is harder than ever, and most people are being eliminated before a human even reads their resume.
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  title: 'Your resume is rejected before a recruiter ever sees it',
                  desc: 'Companies use ATS software to automatically filter out applications. If your resume doesn\'t contain the right keywords in the right places, it gets discarded, no matter how experienced you are.',
                },
                {
                  title: 'You\'re applying without feedback, direction, or a score',
                  desc: 'Every job description is different. Without knowing how your resume actually ranks against a specific role, you are guessing what to highlight and hoping something will eventually land.',
                },
                {
                  title: 'You have no record of where you applied or what happened',
                  desc: 'No system means no visibility. You forget which companies you\'ve contacted, what stage you\'re at, and what made one application better than another.',
                },
              ].map((card) => (
                <div key={card.title} className="rounded-2xl p-7" style={{ background: '#ffffff', border: '1px solid #dce8ff' }}>
                  <div className="w-10 h-1 rounded-full mb-6" style={{ background: '#2a4dbf' }} />
                  <h3 className="font-bold text-lg mb-3 leading-snug" style={{ color: '#0d1b4b' }}>{card.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: '#4a5a8a' }}>{card.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── HOW JOB GENIE HELPS ── */}
        <section style={{ background: '#f5f8ff' }} className="py-20 px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-4" style={{ color: '#0d1b4b' }}>
              How Job Genie Helps
            </h2>
            <p className="text-center text-xl font-semibold mb-4" style={{ color: '#2a4dbf' }}>
              From job posting to confident application, in seconds
            </p>
            <p className="text-center text-base mb-14 max-w-xl mx-auto" style={{ color: '#4a5a8a' }}>
              From the moment you open a job posting to the moment you decide to apply, Job Genie works with you every step of the way.
            </p>
            <div className="flex flex-col gap-5">
              {howSteps.map((step) => (
                <div
                  key={step.num}
                  className="flex gap-5 rounded-2xl p-6 items-start"
                  style={{ background: '#ffffff', border: '1px solid #dce8ff' }}
                >
                  <div
                    className="flex-shrink-0 w-12 h-12 rounded-2xl flex items-center justify-center"
                    style={{ background: '#eef3ff', color: '#2a4dbf', border: '1px solid #c8d8ff' }}
                  >
                    <step.Icon />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-base mb-1.5" style={{ color: '#0d1b4b' }}>{step.title}</h3>
                    <p className="text-sm leading-relaxed" style={{ color: '#4a5a8a' }}>{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── BANNER SLIDER ── */}
        <section style={{ background: 'linear-gradient(160deg, #e0ebff 0%, #eaf2ff 100%)' }} className="px-4 py-16">
          <div className="max-w-5xl mx-auto">
            <BannerSlider />
          </div>
        </section>

        {/* ── FEATURES ── */}
        <section style={{ background: '#ffffff' }} className="py-20 px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-4" style={{ color: '#0d1b4b' }}>
              Features
            </h2>
            <p className="text-center text-xl font-semibold mb-4" style={{ color: '#2a4dbf' }}>
              Everything you need to land more interviews
            </p>
            <p className="text-center text-base mb-12 max-w-xl mx-auto" style={{ color: '#4a5a8a' }}>
              Built for job seekers who want more than just hope when they hit apply.
            </p>
            <div className="grid sm:grid-cols-2 gap-5">
              {[
                { title: 'Neural AI Scoring', desc: 'Our AI model runs entirely in your browser, so your resume and personal data never leave your device.' },
                { title: '5-Layer ATS Simulation', desc: 'We evaluate your resume across keywords, semantic meaning, job title, years of experience, and education, just like ATS software does.' },
                { title: 'Recruiter Confidence Score', desc: 'See which skills are must-haves vs. nice-to-haves, each with a confidence percentage so you know exactly what to work on.' },
                { title: 'Smart Resume Upload', desc: 'Upload your resume as a PDF, Word file, or Google Docs export with no reformatting or manual copy-pasting needed.' },
                { title: 'Job Application Tracking', desc: 'Every application you review is automatically saved to your own Google Sheet, including the company, role, score, and status, all in one place without switching tools.' },
                { title: '40+ Job Boards', desc: 'Works on LinkedIn, Naukri, Greenhouse, Lever, Workday, and many more, right where you already search for jobs.' },
              ].map((f) => (
                <div key={f.title} className="rounded-2xl p-5" style={{ background: '#f5f8ff', border: '1px solid #dce8ff' }}>
                  <h3 className="font-semibold mb-1" style={{ color: '#0d1b4b' }}>{f.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: '#4a5a8a' }}>{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section style={{ background: 'linear-gradient(160deg, #cfdeff 0%, #dce8ff 100%)' }} className="py-24 px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: '#0d1b4b' }}>Ready to stop guessing?</h2>
          <p className="mb-8 max-w-md mx-auto text-lg" style={{ color: '#3a4f7a' }}>
            Install Job Genie free. No signup, no credit card. Works instantly on 40+ job boards.
          </p>
          <a
            href="https://chromewebstore.google.com/detail/mkilmdekgbogefinknfealmoddmgkfcg?utm_source=item-share-cb"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block font-semibold px-8 py-3.5 rounded-xl transition-all text-white"
            style={{ background: '#0d1b4b', boxShadow: '0 4px 20px rgba(13,27,75,0.3)' }}
          >
            Install Chrome Extension Free →
          </a>
        </section>

      </main>
      <Footer light />
    </div>
  )
}
