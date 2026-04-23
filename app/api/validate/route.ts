import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export const dynamic = 'force-dynamic'

const CORS_HEADERS = {
  'Access-Control-Allow-Origin':  '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Content-Type':                 'application/json',
}

export async function OPTIONS() {
  return new NextResponse(null, { status: 200, headers: CORS_HEADERS })
}

export async function GET(req: NextRequest) {
  const email = req.nextUrl.searchParams.get('email')

  if (!email) {
    return NextResponse.json(
      { active: false, error: 'No email' },
      { headers: CORS_HEADERS }
    )
  }

  const { data: user } = await supabase
    .from('users')
    .select('plan, status, paid_until')
    .eq('email', email)
    .single()

  if (!user) {
    return NextResponse.json(
      { active: false, plan: 'free' },
      { headers: CORS_HEADERS }
    )
  }

  const isActive =
    user.status === 'active' &&
    (user.plan === 'lifetime' || new Date(user.paid_until) > new Date())

  return NextResponse.json(
    { active: isActive, plan: user.plan, paidUntil: user.paid_until },
    { headers: CORS_HEADERS }
  )
}
