'use client'

import Link from 'next/link'
import { useSession, signIn, signOut } from 'next-auth/react'
import Image from 'next/image'

export default function Navbar() {
  const { data: session } = useSession()

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-[#26262f] bg-[#0a0a0f]/90 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 font-bold text-white text-lg">
          <div className="w-8 h-8 bg-[#7c5aff] rounded-lg flex items-center justify-center shadow-[0_0_20px_#7c5aff33]">
            <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
              <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2"/>
              <rect x="9" y="3" width="6" height="4" rx="1"/>
              <path d="M9 12h6M9 16h4"/>
            </svg>
          </div>
          Job Tracker Pro
        </Link>

        {/* Nav links */}
        <div className="flex items-center gap-6">
          <Link href="/pricing" className="text-sm text-gray-400 hover:text-white transition-colors">
            Pricing
          </Link>

          {session ? (
            <div className="flex items-center gap-3">
              <Link href="/dashboard" className="text-sm text-gray-400 hover:text-white transition-colors">
                Dashboard
              </Link>
              {session.user?.image && (
                <button
                  onClick={() => signOut()}
                  className="w-8 h-8 rounded-full overflow-hidden border-2 border-[#26262f] hover:border-[#7c5aff] transition-colors"
                  title="Sign out"
                >
                  <Image
                    src={session.user.image}
                    alt={session.user.name ?? 'User'}
                    width={32}
                    height={32}
                    className="object-cover"
                  />
                </button>
              )}
            </div>
          ) : (
            <button
              onClick={() => signIn('google')}
              className="text-sm bg-[#7c5aff] hover:bg-[#9b7dff] text-white px-4 py-2 rounded-xl font-semibold transition-all"
            >
              Sign in
            </button>
          )}
        </div>
      </div>
    </nav>
  )
}
