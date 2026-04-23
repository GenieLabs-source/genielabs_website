import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import PricingCard from '@/components/PricingCard'
import { PLANS } from '@/lib/razorpay'

export default function PricingPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen py-20 px-4 pt-32">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-4xl font-bold text-center mb-4 text-[#f0effe]">
            Simple, transparent pricing
          </h1>
          <p className="text-[#9b98b8] text-center mb-12">
            Pay once or subscribe. Cancel anytime. No key required — just sign in with Google.
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Free tier */}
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

            {/* Monthly */}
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

            {/* Annual */}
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
          <div className="mt-6 max-w-sm mx-auto">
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
      </main>
      <Footer />
    </>
  )
}
