import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { razorpay, PLANS } from '@/lib/razorpay'

export const dynamic = 'force-dynamic'

export async function POST(req: NextRequest) {
  // req is used only for session check — no body needed for lifetime
  void req
  const session = await getServerSession(authOptions)
  if (!session?.user?.email) {
    return NextResponse.json({ error: 'Sign in first' }, { status: 401 })
  }

  try {
    const order = await razorpay.orders.create({
      amount:   PLANS.lifetime.amountPaise, // ₹7,999 in paise
      currency: 'INR',
      receipt:  `lifetime_${Date.now()}`,
      notes: {
        email: session.user.email,
        plan:  'lifetime',
      },
    })

    return NextResponse.json({
      orderId:  order.id,
      amount:   order.amount,
      currency: order.currency,
    })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error'
    console.error('Razorpay order create error:', message)
    return NextResponse.json({ error: 'Could not create order' }, { status: 500 })
  }
}
