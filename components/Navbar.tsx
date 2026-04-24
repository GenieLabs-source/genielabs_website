'use client'

import Link from 'next/link'
import { useSession, signIn, signOut } from 'next-auth/react'
import Image from 'next/image'
import { useState } from 'react'

export default function Navbar({ light = false }: { light?: boolean }) {
  const { data: session } = useSession()
  const [productsOpen, setProductsOpen] = useState(false)

  const navBg    = light ? 'bg-white/80 border-[#dce8ff]' : 'bg-[#0a0a0f]/90 border-[#26262f]'
  const logoText = light ? 'text-[#0d1b4b]' : 'text-white'
  const logoBg   = light ? 'bg-[#0d1b4b]' : 'bg-[#7c5aff]'
  const linkText = light ? 'text-[#4a5a8a] hover:text-[#0d1b4b]' : 'text-gray-400 hover:text-white'
  const dropBg   = light ? 'bg-white border-[#dce8ff]' : 'bg-[#111118] border-[#26262f]'
  const dropHover= light ? 'hover:bg-[#f0f5ff]' : 'hover:bg-[#1a1a24]'
  const btnBg    = light ? 'bg-[#0d1b4b] hover:bg-[#1a2e6e]' : 'bg-[#7c5aff] hover:bg-[#9b7dff]'
  const dropText = light ? 'text-[#0d1b4b]' : 'text-white'
  const dropMuted= light ? 'text-[#4a5a8a]' : 'text-gray-500'

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 border-b backdrop-blur-md ${navBg}`}>
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className={`flex items-center gap-2 font-bold text-lg ${logoText}`}>
          <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${logoBg}`}>
            <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
              <path d="M12 2L2 7l10 5 10-5-10-5z"/>
              <path d="M2 17l10 5 10-5"/>
              <path d="M2 12l10 5 10-5"/>
            </svg>
          </div>
          GenieLabs
        </Link>

        {/* Nav links */}
        <div className="flex items-center gap-6">
          {/* Products dropdown */}
          <div className="relative">
            <button
              onClick={() => setProductsOpen(!productsOpen)}
              onBlur={() => setTimeout(() => setProductsOpen(false), 150)}
              className={`flex items-center gap-1 text-sm transition-colors ${linkText}`}
            >
              Products
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14">
                <path d="M6 9l6 6 6-6"/>
              </svg>
            </button>

            {productsOpen && (
              <div className={`absolute top-8 left-0 w-52 border rounded-xl shadow-xl overflow-hidden ${dropBg}`}>
                <Link href="/products/job-genie" className={`flex items-center gap-3 px-4 py-3 transition-colors ${dropHover}`}>
                  <span className="flex items-center justify-center w-7 h-7 rounded-md" style={{ background: '#0d1b4b' }}>
                    <svg viewBox="0 0 20 20" fill="none" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" width="14" height="14">
                      <path d="M6 2h8a1 1 0 011 1v14a1 1 0 01-1 1H6a1 1 0 01-1-1V3a1 1 0 011-1z"/>
                      <path d="M7 8h6M7 11h4"/>
                      <circle cx="14" cy="14" r="3.5" fill="#22c55e" stroke="none"/>
                      <path d="M12.7 14l.8.8 1.5-1.5" stroke="white" strokeWidth="1.2"/>
                    </svg>
                  </span>
                  <div>
                    <p className={`text-sm font-medium ${dropText}`}>Job Genie</p>
                    <p className={`text-xs ${dropMuted}`}>ATS scorer & tracker</p>
                  </div>
                </Link>
                <Link href="/products/lead-genie" className={`flex items-center gap-3 px-4 py-3 transition-colors ${dropHover}`}>
                  <span className="text-lg">📈</span>
                  <div>
                    <p className={`text-sm font-medium ${dropText}`}>Lead Genie</p>
                    <p className="text-xs text-[#7c5aff]">Coming soon</p>
                  </div>
                </Link>
                <Link href="/products/travel-genie" className={`flex items-center gap-3 px-4 py-3 transition-colors ${dropHover}`}>
                  <span className="text-lg">✈️</span>
                  <div>
                    <p className={`text-sm font-medium ${dropText}`}>Travel Genie</p>
                    <p className="text-xs text-[#7c5aff]">Coming soon</p>
                  </div>
                </Link>
              </div>
            )}
          </div>

          <Link href="/contact" className={`text-sm transition-colors ${linkText}`}>
            Contact
          </Link>

          {session ? (
            <div className="flex items-center gap-3">
              <Link href="/dashboard" className={`text-sm transition-colors ${linkText}`}>
                Dashboard
              </Link>
              {session.user?.image && (
                <button
                  onClick={() => signOut()}
                  className="w-8 h-8 rounded-full overflow-hidden border-2 border-[#dce8ff] hover:border-[#7c5aff] transition-colors"
                  title="Sign out"
                >
                  <Image src={session.user.image} alt={session.user.name ?? 'User'} width={32} height={32} className="object-cover" />
                </button>
              )}
            </div>
          ) : (
            <button
              onClick={() => signIn('google')}
              className={`text-sm text-white px-4 py-2 rounded-xl font-semibold transition-all ${btnBg}`}
            >
              Sign in
            </button>
          )}
        </div>
      </div>
    </nav>
  )
}
