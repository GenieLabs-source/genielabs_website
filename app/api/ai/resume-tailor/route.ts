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
    const { resumeText, jdText, jobTitle, companyName, googleToken } = body

    if (!resumeText || !jdText) {
      return NextResponse.json(
        { error: 'resumeText and jdText are required' },
        { status: 400, headers: CORS }
      )
    }

    // Verify identity via Google token (fail open — network errors should not block users)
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

    const prompt = `You are an expert ATS resume optimization specialist. Your job is to help candidates tailor their EXISTING resume to a specific job description WITHOUT fabricating any skills or experience.

JOB TITLE: ${jobTitle || 'Not specified'}
COMPANY: ${companyName || 'Not specified'}

--- JOB DESCRIPTION ---
${jdText.slice(0, 3000)}

--- CANDIDATE'S CURRENT RESUME ---
${resumeText.slice(0, 3000)}

Analyze the resume against the JD and return ONLY a valid JSON object in this exact structure:

{
  "summaryRewrite": {
    "original": "The candidate's current professional summary or first job title (copy verbatim)",
    "suggested": "Rewritten version optimized for this specific role using JD keywords — only rephrasing existing facts",
    "reasoning": "One sentence explaining what changed and why it helps ATS"
  },
  "keywordsToEmphasize": [
    {
      "keyword": "keyword present in JD",
      "foundIn": "exact section/phrase where it appears in the resume",
      "suggestion": "how to use this keyword more prominently or consistently"
    }
  ],
  "skillsToAdd": [
    {
      "skill": "skill already demonstrated in resume but not named explicitly",
      "currentPhrasing": "how the resume currently describes this",
      "suggestedPhrasing": "explicit phrasing that matches JD terminology"
    }
  ],
  "skillGaps": [
    {
      "skill": "skill explicitly required in JD that is ABSENT from the resume",
      "importance": "required or preferred",
      "note": "Honest note — do not suggest adding this if the candidate does not have it"
    }
  ],
  "atsScore": {
    "current": 45,
    "projected": 72,
    "reasoning": "Brief explanation of score change"
  }
}

CRITICAL RULES:
- NEVER invent skills, projects, companies, or qualifications
- Only suggest rephrasing what is ALREADY in the resume
- skillGaps must list genuinely missing requirements — show them honestly
- skillsToAdd must only include things present in the resume
- keywordsToEmphasize must only reference things actually in the resume
- Return valid JSON only — no markdown, no explanation text outside JSON`

    const completion = await openai.chat.completions.create({
      model: 'openai/gpt-4o',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.2,
      response_format: { type: 'json_object' },
      max_tokens: 1800,
    })

    const raw = completion.choices[0].message.content || '{}'
    const result = JSON.parse(raw)

    return NextResponse.json({ ok: true, ...result }, { headers: CORS })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'AI error'
    return NextResponse.json({ error: message }, { status: 500, headers: CORS })
  }
}
