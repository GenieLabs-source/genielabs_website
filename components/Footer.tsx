import Link from 'next/link'

export default function Footer({ light = false }: { light?: boolean }) {
  const bg      = light ? 'bg-white/60 border-[#dce8ff]' : 'border-[#26262f]'
  const logoClr = light ? 'text-[#0d1b4b]' : 'text-white'
  const logoBg  = light ? 'bg-[#0d1b4b]' : 'bg-[#7c5aff]'
  const head    = light ? 'text-[#4a5a8a]' : 'text-[#55526e]'
  const link    = light ? 'text-[#4a5a8a] hover:text-[#0d1b4b]' : 'text-gray-500 hover:text-gray-300'
  const copy    = light ? 'text-[#8a9abd]' : 'text-[#55526e]'
  const div     = light ? 'border-[#dce8ff]' : 'border-[#26262f]'

  return (
    <footer className={`border-t py-12 px-4 mt-20 ${bg}`}>
      <div className="max-w-6xl mx-auto">
        <div className="grid sm:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div>
            <div className={`flex items-center gap-2 font-bold mb-3 ${logoClr}`}>
              <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${logoBg}`}>
                <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" width="14" height="14">
                  <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                  <path d="M2 17l10 5 10-5"/>
                  <path d="M2 12l10 5 10-5"/>
                </svg>
              </div>
              GenieLabs
            </div>
            <p className={`text-sm ${head}`}>AI-powered Chrome extensions for modern professionals.</p>
          </div>

          {/* Products */}
          <div>
            <p className={`text-xs font-bold uppercase tracking-widest mb-4 ${head}`}>Products</p>
            <div className="flex flex-col gap-2">
              <Link href="/products/job-genie" className={`text-sm transition-colors ${link}`}>Job Genie</Link>
              <Link href="/products/lead-genie" className={`text-sm transition-colors ${link}`}>Lead Genie <span className="text-xs text-[#7c5aff]">Soon</span></Link>
              <Link href="/products/travel-genie" className={`text-sm transition-colors ${link}`}>Travel Genie <span className="text-xs text-[#7c5aff]">Soon</span></Link>
            </div>
          </div>

          {/* Legal */}
          <div>
            <p className={`text-xs font-bold uppercase tracking-widest mb-4 ${head}`}>Legal</p>
            <div className="flex flex-col gap-2">
              <Link href="/privacy" className={`text-sm transition-colors ${link}`}>Privacy Policy</Link>
              <Link href="/terms" className={`text-sm transition-colors ${link}`}>Terms &amp; Conditions</Link>
              <Link href="/contact" className={`text-sm transition-colors ${link}`}>Contact Us</Link>
            </div>
          </div>
        </div>

        <div className={`border-t pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 ${div}`}>
          <p className={`text-xs ${copy}`}>© {new Date().getFullYear()} GenieLabs. All rights reserved.</p>
          <a href="mailto:support.genielabs@gmail.com" className={`text-xs transition-colors ${copy} hover:text-[#0d1b4b]`}>
            support.genielabs@gmail.com
          </a>
        </div>
      </div>
    </footer>
  )
}
