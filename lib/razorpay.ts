import Razorpay from 'razorpay'
import crypto from 'crypto'

// Server-side Razorpay instance (lazy — only used at request time, never at build time)
export const razorpay = new Razorpay({
  key_id:     process.env.RAZORPAY_KEY_ID     ?? 'placeholder',
  key_secret: process.env.RAZORPAY_KEY_SECRET ?? 'placeholder',
})

// Plan configuration
export const PLANS = {
  monthly: {
    planId:       process.env.RAZORPAY_PLAN_ID_MONTHLY!,
    name:         'Monthly',
    displayPrice: '₹499',
    period:       '/month',
    savings:      null,
    amountPaise:  49900,   // ₹499 in paise
    type:         'subscription' as const,
  },
  annual: {
    planId:       process.env.RAZORPAY_PLAN_ID_ANNUAL!,
    name:         'Annual',
    displayPrice: '₹3,999',
    period:       '/year',
    savings:      'Save 33%',
    amountPaise:  399900,  // ₹3,999 in paise
    type:         'subscription' as const,
  },
  lifetime: {
    planId:       null,
    name:         'Lifetime',
    displayPrice: '₹7,999',
    period:       'one-time',
    savings:      'Best value',
    amountPaise:  799900,  // ₹7,999 in paise
    type:         'order' as const,
  },
} as const

export type PlanKey = keyof typeof PLANS

// Verify Razorpay payment signature (subscription payment)
export function verifySubscriptionSignature(
  razorpay_payment_id: string,
  razorpay_subscription_id: string,
  razorpay_signature: string
): boolean {
  const body = razorpay_payment_id + '|' + razorpay_subscription_id
  const expected = crypto
    .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET!)
    .update(body)
    .digest('hex')
  return expected === razorpay_signature
}

// Verify Razorpay payment signature (one-time order)
export function verifyOrderSignature(
  razorpay_order_id: string,
  razorpay_payment_id: string,
  razorpay_signature: string
): boolean {
  const body = razorpay_order_id + '|' + razorpay_payment_id
  const expected = crypto
    .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET!)
    .update(body)
    .digest('hex')
  return expected === razorpay_signature
}

// Verify Razorpay webhook signature
export function verifyWebhookSignature(body: string, signature: string): boolean {
  const expected = crypto
    .createHmac('sha256', process.env.RAZORPAY_WEBHOOK_SECRET!)
    .update(body)
    .digest('hex')
  return expected === signature
}

// Calculate paid_until based on plan
export function getPaidUntil(plan: PlanKey): string {
  const now = new Date()
  if (plan === 'lifetime') return '2099-01-01T00:00:00Z'
  if (plan === 'annual')   { now.setFullYear(now.getFullYear() + 1) }
  if (plan === 'monthly')  { now.setMonth(now.getMonth() + 1) }
  return now.toISOString()
}
