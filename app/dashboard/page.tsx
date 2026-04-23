import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { redirect } from 'next/navigation'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Image from 'next/image'

interface ExtendedUser {
  name?: string | null
  email?: string | null
  image?: string | null
  plan?: string
  status?: string
  paidUntil?: string | null
}

export default async function DashboardPage() {
  const session = await getServerSession(authOptions)
  if (!session) redirect('/api/auth/signin?callbackUrl=/dashboard')

  const user = session.user as ExtendedUser
  const isActive = user.status === 'active'
  const planLabel: Record<string, string> = {
    free:     'Free',
    monthly:  'Monthly Pro',
    annual:   'Annual Pro',
    lifetime: 'Lifetime Pro',
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen py-20 px-4 pt-32">
        <div className="max-w-lg mx-auto">
          {/* User info */}
          <div className="flex items-center gap-4 mb-8">
            {user.image && (
              <Image
                src={user.image}
                alt={user.name ?? 'User avatar'}
                width={48}
                height={48}
                className="rounded-full"
              />
            )}
            <div>
              <div className="font-semibold text-[#f0effe]">{user.name}</div>
              <div className="text-[#9b98b8] text-sm">{user.email}</div>
            </div>
          </div>

          {/* Plan status */}
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 mb-6">
            <div className="flex items-center justify-between mb-4">
              <div className="font-semibold text-lg text-[#f0effe]">Your Plan</div>
              <span
                className={`text-xs font-bold px-3 py-1 rounded-full ${
                  isActive
                    ? 'bg-green-900 text-green-400'
                    : 'bg-gray-800 text-gray-400'
                }`}
              >
                {isActive ? '● Active' : '○ Inactive'}
              </span>
            </div>

            <div className="text-2xl font-bold text-violet-400 mb-1">
              {planLabel[user.plan ?? 'free'] ?? 'Free'}
            </div>

            {user.paidUntil && user.plan !== 'lifetime' && (
              <div className="text-sm text-gray-400">
                Valid until{' '}
                {new Date(user.paidUntil).toLocaleDateString('en-IN', {
                  day:   'numeric',
                  month: 'long',
                  year:  'numeric',
                })}
              </div>
            )}
            {user.plan === 'lifetime' && (
              <div className="text-sm text-green-400">Lifetime access — never expires</div>
            )}

            {!isActive && (
              <a
                href="/pricing"
                className="mt-4 inline-block bg-violet-600 hover:bg-violet-500 text-white px-4 py-2 rounded-xl text-sm font-semibold transition-all"
              >
                Upgrade to Pro →
              </a>
            )}
          </div>

          {/* How to activate extension */}
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
            <div className="font-semibold mb-4 text-[#f0effe]">
              {isActive
                ? '✅ Extension Activation'
                : '📋 How to Activate After Upgrading'}
            </div>
            <ol className="flex flex-col gap-3 text-sm text-gray-300">
              <li className="flex gap-3">
                <span className="w-6 h-6 rounded-full bg-violet-900 text-violet-300 text-xs flex items-center justify-center flex-shrink-0 font-bold">
                  1
                </span>
                Install the extension from Chrome Web Store
              </li>
              <li className="flex gap-3">
                <span className="w-6 h-6 rounded-full bg-violet-900 text-violet-300 text-xs flex items-center justify-center flex-shrink-0 font-bold">
                  2
                </span>
                Sign in with Google using{' '}
                <strong className="text-white">{user.email}</strong>
              </li>
              <li className="flex gap-3">
                <span className="w-6 h-6 rounded-full bg-violet-900 text-violet-300 text-xs flex items-center justify-center flex-shrink-0 font-bold">
                  3
                </span>
                Extension unlocks automatically — no key needed
              </li>
            </ol>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
