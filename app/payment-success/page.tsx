import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function PaymentSuccessPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen flex items-center justify-center px-4 pt-16">
        <div className="max-w-md text-center">
          <div className="text-6xl mb-6">🎉</div>
          <h1 className="text-3xl font-bold mb-3 text-[#f0effe]">Payment successful!</h1>
          <p className="text-[#9b98b8] mb-8">
            Your account is now active. Here is how to use it:
          </p>
          <ol className="text-left flex flex-col gap-4 mb-8">
            <li className="flex gap-3 items-start">
              <span className="w-8 h-8 rounded-full bg-violet-900 text-violet-300 font-bold flex items-center justify-center flex-shrink-0 text-sm">
                1
              </span>
              <div>
                <div className="font-semibold text-[#f0effe]">Install the extension</div>
                <a
                  href="CHROME_WEB_STORE_URL_PLACEHOLDER"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-violet-400 hover:text-violet-300 text-sm underline"
                >
                  Open Chrome Web Store →
                </a>
              </div>
            </li>
            <li className="flex gap-3 items-start">
              <span className="w-8 h-8 rounded-full bg-violet-900 text-violet-300 font-bold flex items-center justify-center flex-shrink-0 text-sm">
                2
              </span>
              <div>
                <div className="font-semibold text-[#f0effe]">
                  Sign in with Google in the extension
                </div>
                <div className="text-[#9b98b8] text-sm">
                  Use the same Google account you just paid with
                </div>
              </div>
            </li>
            <li className="flex gap-3 items-start">
              <span className="w-8 h-8 rounded-full bg-green-900 text-green-300 font-bold flex items-center justify-center flex-shrink-0 text-sm">
                ✓
              </span>
              <div>
                <div className="font-semibold text-green-400">You are all set</div>
                <div className="text-[#9b98b8] text-sm">
                  Neural AI + Recruiter Confidence unlocked
                </div>
              </div>
            </li>
          </ol>
          <Link
            href="/dashboard"
            className="inline-block bg-violet-600 hover:bg-violet-500 text-white px-6 py-3 rounded-xl font-semibold transition-all"
          >
            Go to Dashboard →
          </Link>
        </div>
      </main>
      <Footer />
    </>
  )
}
