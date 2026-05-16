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

const TONE_INSTRUCTIONS: Record<string, string> = {
  professional: 'Formal, polished, and business-like. Avoid contractions. Use industry terminology.',
  friendly: 'Warm, personable, and conversational. Contractions are fine. Show personality while staying professional.',
  concise: 'Short and direct. Maximum 3 paragraphs. No filler phrases. Every sentence adds value.',
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { resumeText, jdText, jobTitle, companyName, tone = 'professional', googleToken } = body

    if (!resumeText || !jdText) {
      return NextResponse.json(
        { error: 'resumeText and jdText are required' },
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

    const toneGuide = TONE_INSTRUCTIONS[tone] || TONE_INSTRUCTIONS.professional

    const prompt = `You are an expert cover letter writer. Write a compelling, highly personalized cover letter based ONLY on the candidate's actual resume — never fabricate experience.

JOB TITLE: ${jobTitle || 'the role'}
COMPANY: ${companyName || 'the company'}
TONE: ${tone} — ${toneGuide}

--- JOB DESCRIPTION ---
${jdText.slice(0, 2500)}

--- CANDIDATE'S RESUME ---
${resumeText.slice(0, 2500)}

COVER LETTER REQUIREMENTS:
1. Opening paragraph: Hook that connects the candidate's strongest relevant experience directly to the role. Name the job title and company.
2. Middle paragraph(s): 2–3 specific achievements or skills from the resume that map to the JD's key requirements. Use numbers/metrics if available in the resume.
3. Closing paragraph: Express genuine interest, mention the company specifically (not generically), and include a clear call to action.
4. Sign-off: "Sincerely," then leave [Your Name] as placeholder.

STRICT RULES:
- Only reference experience and skills that exist in the resume
- Do not use generic filler phrases like "I am excited to apply" or "I believe I am a perfect fit"
- Do not fabricate metrics — only use numbers from the resume
- Maximum 350 words
- Do not include subject line, date, or address header — just the letter body

Write the cover letter now:`

    const completion = await openai.chat.completions.create({
      model: 'openai/gpt-4o',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.6,
      max_tokens: 700,
    })

    const coverLetter = completion.choices[0].message.content?.trim() || ''

    return NextResponse.json({ ok: true, coverLetter }, { headers: CORS })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'AI error'
    return NextResponse.json({ error: message }, { status: 500, headers: CORS })
  }
}
