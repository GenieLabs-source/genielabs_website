import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { razorpay, PLANS, PlanKey } from '@/lib/razorpay'

export const dynamic = 'force-dynamic'

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions)
  if (!session?.user?.email) {
    return NextResponse.json({ error: 'Sign in first' }, { status: 401 })
  }

  const { plan } = (await req.json()) as { plan: PlanKey }
  const planConfig = PLANS[plan]

  if (!planConfig || planConfig.type !== 'subscription') {
    return NextResponse.json({ error: 'Invalid plan' }, { status: 400 })
  }

  try {
    const subscription = await razorpay.subscriptions.create({
      plan_id:         planConfig.planId!,
      customer_notify: 1,   // Razorpay sends payment reminders to customer
      total_count:     120, // Max billing cycles (10 years — effectively unlimited)
      notes: {
        email: session.user.email,
        plan,
      },
    })

    return NextResponse.json({
      subscriptionId: subscription.id,
      plan,
    })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error'
    console.error('Razorpay subscription create error:', message)
    return NextResponse.json({ error: 'Could not create subscription' }, { status: 500 })
  }
}
