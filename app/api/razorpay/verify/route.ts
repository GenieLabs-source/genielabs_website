import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'

export const dynamic = 'force-dynamic'
import {
  verifySubscriptionSignature,
  verifyOrderSignature,
  getPaidUntil,
  PlanKey,
} from '@/lib/razorpay'
import { supabaseAdmin } from '@/lib/supabase'

interface SubscriptionPayload {
  type: 'subscription'
  plan: PlanKey
  razorpay_payment_id: string
  razorpay_subscription_id: string
  razorpay_signature: string
}

interface OrderPayload {
  type: 'order'
  plan: PlanKey
  razorpay_payment_id: string
  razorpay_order_id: string
  razorpay_signature: string
}

type VerifyPayload = SubscriptionPayload | OrderPayload

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions)
  if (!session?.user?.email) {
    return NextResponse.json({ error: 'Not signed in' }, { status: 401 })
  }

  const body = (await req.json()) as VerifyPayload
  const { type, plan } = body

  let valid = false

  if (type === 'subscription') {
    const { razorpay_payment_id, razorpay_subscription_id, razorpay_signature } = body as SubscriptionPayload
    valid = verifySubscriptionSignature(
      razorpay_payment_id,
      razorpay_subscription_id,
      razorpay_signature
    )
    if (valid) {
      await supabaseAdmin.from('users').upsert({
        email:                    session.user.email,
        plan,
        status:                   'active',
        paid_until:               getPaidUntil(plan),
        razorpay_subscription_id: razorpay_subscription_id,
      }, { onConflict: 'email' })
    }
  }

  if (type === 'order') {
    const { razorpay_payment_id, razorpay_order_id, razorpay_signature } = body as OrderPayload
    valid = verifyOrderSignature(razorpay_order_id, razorpay_payment_id, razorpay_signature)
    if (valid) {
      await supabaseAdmin.from('users').upsert({
        email:      session.user.email,
        plan:       'lifetime',
        status:     'active',
        paid_until: getPaidUntil('lifetime'),
      }, { onConflict: 'email' })
    }
  }

  if (!valid) {
    return NextResponse.json({ error: 'Invalid payment signature' }, { status: 400 })
  }

  return NextResponse.json({ success: true, plan })
}
