import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'

export const dynamic = 'force-dynamic'

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
}

export async function OPTIONS() {
  return new NextResponse(null, { status: 200, headers: CORS })
}

async function verifyGoogleToken(token: string): Promise<string | null> {
  try {
    const res = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
      headers: { Authorization: `Bearer ${token}` },
    })
    if (!res.ok) return null
    const data = await res.json()
    return data.email || null
  } catch {
    return null
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { question, resumeText, jdText, jobTitle, companyName, maxWords = 100, googleToken } = body

    if (!question || !resumeText) {
      return NextResponse.json(
        { error: 'question and resumeText are required' },
        { status: 400, headers: CORS }
      )
    }

    if (googleToken) {
      const email = await verifyGoogleToken(googleToken)
      if (!email) {
        return NextResponse.json(
          { error: 'Invalid or expired Google token. Please sign in again.' },
          { status: 401, headers: CORS }
        )
      }
    }

    const openai = new OpenAI({
      apiKey: process.env.OPENROUTER_API_KEY,
      baseURL: 'https://openrouter.ai/api/v1',
      defaultHeaders: {
        'HTTP-Referer': 'https://mygenielabs.com',
        'X-Title': 'Job Genie',
      },
    })

    const prompt = `You are helping a job applicant answer a custom application question. Answer ONLY using information from the candidate's resume — never fabricate experience.

APPLYING FOR: ${jobTitle || 'the role'} at ${companyName || 'the company'}

--- CANDIDATE'S RESUME ---
${resumeText.slice(0, 2000)}

${jdText ? `--- JOB DESCRIPTION (for context) ---\n${jdText.slice(0, 1000)}` : ''}

--- CUSTOM APPLICATION QUESTION ---
${question}

Write a concise, honest answer in ${maxWords} words or fewer.
- Use first person
- Only reference what is in the resume
- Be specific, not generic
- If the question asks for a number (e.g. years of experience), use the number from the resume
- Do not start with "I am excited" or similar filler
- Return only the answer text, no preamble`

    const completion = await openai.chat.completions.create({
      model: 'openai/gpt-4o-mini',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.4,
      max_tokens: 250,
    })

    const answer = completion.choices[0].message.content?.trim() || ''

    return NextResponse.json({ ok: true, answer }, { headers: CORS })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'AI error'
    return NextResponse.json({ error: message }, { status: 500, headers: CORS })
  }
}
