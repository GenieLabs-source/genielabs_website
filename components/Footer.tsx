import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="border-t border-[#26262f] py-10 px-4 mt-20">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Logo */}
        <div className="flex items-center gap-2 font-bold text-white">
          <div className="w-7 h-7 bg-[#7c5aff] rounded-lg flex items-center justify-center shadow-[0_0_20px_#7c5aff33]">
            <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" width="14" height="14">
              <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2"/>
              <rect x="9" y="3" width="6" height="4" rx="1"/>
              <path d="M9 12h6M9 16h4"/>
            </svg>
          </div>
          Job Tracker Pro
        </div>

        {/* Links */}
        <div className="flex items-center gap-6 text-sm text-gray-500">
          <Link href="/pricing" className="hover:text-gray-300 transition-colors">
            Pricing
          </Link>
          <Link href="/privacy" className="hover:text-gray-300 transition-colors">
            Privacy Policy
          </Link>
          <a href="mailto:support@yourdomain.com" className="hover:text-gray-300 transition-colors">
            Contact
          </a>
        </div>

        <p className="text-xs text-gray-600">
          © {new Date().getFullYear()} Job Tracker Pro. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
