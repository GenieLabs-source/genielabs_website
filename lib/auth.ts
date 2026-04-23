import { NextAuthOptions } from 'next-auth'
import GoogleProvider from 'next-auth/providers/google'
import { supabaseAdmin } from './supabase'

export const authOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId:     process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],
  callbacks: {
    async signIn({ user, account }) {
      if (!user.email) return false

      // Upsert user in Supabase on every Google sign-in
      await supabaseAdmin
        .from('users')
        .upsert(
          {
            email:      user.email,
            google_id:  account?.providerAccountId,
            name:       user.name,
            avatar_url: user.image,
          },
          { onConflict: 'email', ignoreDuplicates: false }
        )

      return true
    },

    async session({ session }) {
      // Attach live license data to session for dashboard display
      if (session.user?.email) {
        const { data } = await supabaseAdmin
          .from('users')
          .select('plan, status, paid_until')
          .eq('email', session.user.email)
          .single()

        if (data) {
          const extUser = session.user as typeof session.user & {
            plan: string
            status: string
            paidUntil: string | null
          }
          extUser.plan      = data.plan
          extUser.status    = data.status
          extUser.paidUntil = data.paid_until
        }
      }
      return session
    },
  },
  pages: {
    signIn: '/api/auth/signin',
  },
  secret: process.env.NEXTAUTH_SECRET,
}
