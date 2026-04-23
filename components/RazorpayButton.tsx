'use client'

import { useState } from 'react'
import { useSession, signIn } from 'next-auth/react'
import { PlanKey } from '@/lib/razorpay'

// Razorpay JS SDK type (loaded from CDN via Script tag in layout)
declare global {
  interface Window {
    Razorpay: new (options: Record<string, unknown>) => {
      on: (event: string, handler: (response: Record<string, unknown>) => void) => void
      open: () => void
    }
  }
}

interface RazorpayButtonProps {
  plan: PlanKey
  label?: string
  className?: string
}

export default function RazorpayButton({
  plan,
  label = 'Get Started',
  className = '',
}: RazorpayButtonProps) {
  const { data: session } = useSession()
  const [loading, setLoading] = useState(false)
  const [error,   setError]   = useState<string | null>(null)

  async function handleClick() {
    // If not signed in, trigger Google sign-in first
    if (!session) {
      await signIn('google', { callbackUrl: '/pricing' })
      return
    }

    setLoading(true)
    setError(null)

    try {
      if (plan === 'monthly' || plan === 'annual') {
        await handleSubscription()
      } else {
        await handleOrder()
      }
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Payment failed. Please try again.'
      setError(message)
      setLoading(false)
    }
  }

  // ── Subscription flow (monthly / annual) ───────────────────────────────────
  async function handleSubscription() {
    // Step 1: Create Razorpay subscription on server
    const res = await fetch('/api/razorpay/create-subscription', {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify({ plan }),
    })
    const data = (await res.json()) as { subscriptionId?: string; error?: string }
    if (!res.ok) throw new Error(data.error ?? 'Failed to create subscription')

    // Step 2: Open Razorpay modal
    openModal({
      subscription_id: data.subscriptionId,
      amount:          undefined,
      order_id:        undefined,
      onSuccess: async (response: Record<string, unknown>) => {
        // Step 3: Verify on server + activate
        await verifyPayment({
          type:                     'subscription',
          plan,
          razorpay_payment_id:      response['razorpay_payment_id'] as string,
          razorpay_subscription_id: response['razorpay_subscription_id'] as string,
          razorpay_signature:       response['razorpay_signature'] as string,
        })
      },
    })
  }

  // ── Order flow (lifetime one-time) ─────────────────────────────────────────
  async function handleOrder() {
    // Step 1: Create Razorpay order on server
    const res = await fetch('/api/razorpay/create-order', {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify({ plan }),
    })
    const data = (await res.json()) as { orderId?: string; amount?: number; error?: string }
    if (!res.ok) throw new Error(data.error ?? 'Failed to create order')

    // Step 2: Open Razorpay modal
    openModal({
      order_id:        data.orderId,
      amount:          data.amount,
      subscription_id: undefined,
      onSuccess: async (response: Record<string, unknown>) => {
        await verifyPayment({
          type:                'order',
          plan,
          razorpay_payment_id: response['razorpay_payment_id'] as string,
          razorpay_order_id:   response['razorpay_order_id']   as string,
          razorpay_signature:  response['razorpay_signature']  as string,
        })
      },
    })
  }

  // ── Opens Razorpay modal ───────────────────────────────────────────────────
  function openModal({
    subscription_id,
    order_id,
    amount,
    onSuccess,
  }: {
    subscription_id?: string
    order_id?: string
    amount?: number
    onSuccess: (response: Record<string, unknown>) => Promise<void>
  }) {
    const options: Record<string, unknown> = {
      key:         process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
      name:        'Job Tracker Pro',
      description: plan.charAt(0).toUpperCase() + plan.slice(1) + ' Plan',
      image:       '/logo.png',
      prefill: {
        email: session?.user?.email ?? '',
        name:  session?.user?.name  ?? '',
      },
      theme: { color: '#7c5aff' },
      handler: onSuccess,
      modal: {
        ondismiss: () => setLoading(false),
      },
    }

    if (subscription_id) options['subscription_id'] = subscription_id
    if (order_id)        { options['order_id'] = order_id; options['amount'] = amount; options['currency'] = 'INR' }

    const rzp = new window.Razorpay(options)
    rzp.on('payment.failed', (response: Record<string, unknown>) => {
      const errObj = response['error'] as Record<string, string> | undefined
      setError('Payment failed: ' + (errObj?.['description'] ?? 'Unknown error'))
      setLoading(false)
    })
    rzp.open()
  }

  // ── Verify payment with server ─────────────────────────────────────────────
  async function verifyPayment(payload: Record<string, unknown>) {
    const res = await fetch('/api/razorpay/verify', {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify(payload),
    })
    const data = (await res.json()) as { success?: boolean; error?: string }

    if (!res.ok || !data.success) {
      throw new Error(data.error ?? 'Verification failed')
    }

    // Success — redirect to success page
    window.location.href = '/payment-success?plan=' + plan
  }

  return (
    <div>
      <button
        onClick={handleClick}
        disabled={loading}
        className={`w-full py-3 rounded-xl font-semibold transition-all disabled:opacity-60 ${className}`}
      >
        {loading ? 'Processing…' : label}
      </button>
      {error && (
        <p className="text-red-400 text-xs mt-2 text-center">{error}</p>
      )}
    </div>
  )
}
