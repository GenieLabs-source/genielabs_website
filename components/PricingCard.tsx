import RazorpayButton from './RazorpayButton'
import { PlanKey } from '@/lib/razorpay'

interface Feature {
  text: string
  included: boolean
}

interface PricingCardProps {
  planKey: PlanKey | 'free'
  name: string
  displayPrice: string
  period: string
  savings: string | null
  isPopular: boolean
  features: Feature[]
}

export default function PricingCard({
  planKey,
  name,
  displayPrice,
  period,
  savings,
  isPopular,
  features,
}: PricingCardProps) {
  return (
    <div
      className={`rounded-2xl border p-6 flex flex-col gap-5 relative ${
        isPopular
          ? 'border-violet-500 bg-violet-950/20'
          : 'border-gray-800 bg-gray-900'
      }`}
    >
      {isPopular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-violet-600 text-white text-xs font-bold px-3 py-1 rounded-full">
          Most Popular
        </div>
      )}

      {savings && (
        <span className="text-xs font-bold text-green-400 uppercase tracking-wider">
          {savings}
        </span>
      )}

      <div>
        <div className="text-lg font-semibold text-gray-300">{name}</div>
        <div className="flex items-end gap-1 mt-1">
          <span className="text-4xl font-bold text-white">{displayPrice}</span>
          <span className="text-gray-500 mb-1 text-sm">{period}</span>
        </div>
      </div>

      <ul className="flex flex-col gap-2 flex-1">
        {features.map((f, i) => (
          <li
            key={i}
            className={`flex items-center gap-2 text-sm ${
              f.included ? 'text-gray-300' : 'text-gray-600 line-through'
            }`}
          >
            <span className={f.included ? 'text-green-400' : 'text-gray-700'}>
              {f.included ? '✓' : '✗'}
            </span>
            {f.text}
          </li>
        ))}
      </ul>

      {planKey === 'free' ? (
        <a
          href="CHROME_WEB_STORE_URL_PLACEHOLDER"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-3 rounded-xl font-semibold text-center bg-gray-800 hover:bg-gray-700 text-white transition-all block"
        >
          Install Free
        </a>
      ) : (
        <RazorpayButton
          plan={planKey as PlanKey}
          label="Get Started"
          className={
            isPopular
              ? 'bg-violet-600 hover:bg-violet-500 text-white'
              : 'bg-gray-800 hover:bg-gray-700 text-white'
          }
        />
      )}
    </div>
  )
}
