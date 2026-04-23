import { NextRequest, NextResponse } from 'next/server'
import { verifyWebhookSignature, getPaidUntil, PlanKey } from '@/lib/razorpay'
import { supabaseAdmin } from '@/lib/supabase'

// Must read raw body for signature verification
export const config = { api: { bodyParser: false } }

interface RazorpayWebhookEvent {
  event: string
  payload: {
    subscription?: {
      entity: {
        id: string
        notes?: Record<string, string>
      }
    }
    payment?: {
      entity: {
        notes?: Record<string, string>
      }
    }
  }
}

export async function POST(req: NextRequest) {
  const rawBody  = await req.text()
  const signature = req.headers.get('x-razorpay-signature') ?? ''

  // Verify webhook authenticity
  if (!verifyWebhookSignature(rawBody, signature)) {
    console.error('Invalid Razorpay webhook signature')
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 })
  }

  const event = JSON.parse(rawBody) as RazorpayWebhookEvent
  const eventType = event.event

  switch (eventType) {

    // Subscription renewed successfully — extend paid_until
    case 'subscription.charged': {
      const sub   = event.payload.subscription?.entity
      if (!sub) break
      const subId = sub.id
      const notes = sub.notes ?? {}
      const plan  = (notes['plan'] ?? 'monthly') as PlanKey

      // Look up user by subscription ID
      const { data: user } = await supabaseAdmin
        .from('users')
        .select('email')
        .eq('razorpay_subscription_id', subId)
        .single()

      if (user) {
        await supabaseAdmin
          .from('users')
          .update({
            status:     'active',
            paid_until: getPaidUntil(plan),
          })
          .eq('razorpay_subscription_id', subId)

        console.log(`Renewed ${plan} for ${user.email}`)
      }
      break
    }

    // Subscription cancelled by user
    case 'subscription.cancelled': {
      const subId = event.payload.subscription?.entity.id
      if (!subId) break
      await supabaseAdmin
        .from('users')
        .update({ status: 'cancelled', plan: 'free' })
        .eq('razorpay_subscription_id', subId)
      break
    }

    // Subscription halted — payment failed after retries
    case 'subscription.halted': {
      const subId = event.payload.subscription?.entity.id
      if (!subId) break
      await supabaseAdmin
        .from('users')
        .update({ status: 'expired' })
        .eq('razorpay_subscription_id', subId)
      break
    }

    // One-time payment captured (lifetime plan)
    case 'payment.captured': {
      const payment = event.payload.payment?.entity
      if (!payment) break
      const notes = payment.notes ?? {}
      const email = notes['email']
      const plan  = notes['plan']

      if (email && plan === 'lifetime') {
        await supabaseAdmin.from('users').upsert({
          email,
          plan:       'lifetime',
          status:     'active',
          paid_until: getPaidUntil('lifetime'),
        }, { onConflict: 'email' })
      }
      break
    }
  }

  return NextResponse.json({ received: true })
}
