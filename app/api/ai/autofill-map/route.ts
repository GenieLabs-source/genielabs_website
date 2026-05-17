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
    const { fields, profile, jdText, jobTitle, companyName, googleToken } = body

    if (!fields?.length || !profile) {
      return NextResponse.json(
        { error: 'fields and profile are required' },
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

    // Build a readable profile string (skip empty values)
    const profileLines = [
      profile.name               && `Full Name: ${profile.name}`,
      profile.email              && `Email: ${profile.email}`,
      profile.phone              && `Phone (${profile.phoneType || 'Mobile'}): ${profile.phone}`,
      profile.location           && `Location / City: ${profile.location}`,
      profile.address            && `Address: ${profile.address}`,
      profile.postalCode         && `Postal Code: ${profile.postalCode}`,
      profile.state              && `State / County: ${profile.state}`,
      profile.linkedin           && `LinkedIn URL: ${profile.linkedin}`,
      profile.github             && `GitHub URL: ${profile.github}`,
      profile.portfolio          && `Portfolio / Website: ${profile.portfolio}`,
      profile.title              && `Current Job Title: ${profile.title}`,
      profile.currentCompany     && `Current Company: ${profile.currentCompany}`,
      profile.exp                && `Total Years of Experience: ${profile.exp}`,
      profile.notice             && `Notice Period: ${profile.notice}`,
      profile.ctc                && `Current Salary / CTC: ${profile.ctc}`,
      profile.expectedCTC        && `Expected Salary / CTC: ${profile.expectedCTC}`,
      profile.availableFrom      && `Available From: ${profile.availableFrom}`,
      profile.highestDegree      && `Highest Degree: ${profile.highestDegree}`,
      profile.graduationYear     && `Graduation Year: ${profile.graduationYear}`,
      profile.skills             && `Skills: ${profile.skills}`,
      profile.workAuthUS         && `Authorized to work in US: ${profile.workAuthUS}`,
      profile.requireSponsorship && `Requires visa sponsorship: ${profile.requireSponsorship}`,
      profile.disability         && `Disability status: ${profile.disability}`,
      profile.veteran            && `Veteran status: ${profile.veteran}`,
      profile.lgbtq              && `LGBTQ+ identity: ${profile.lgbtq}`,
      profile.hispanic           && `Hispanic/Latino: ${profile.hispanic}`,
      profile.gender             && `Gender: ${profile.gender}`,
      profile.race               && `Race/Ethnicity: ${profile.race}`,
      profile.pronouns           && `Pronouns: ${profile.pronouns}`,
    ].filter(Boolean).join('\n')

    // Describe each scanned field concisely for the AI
    const fieldLines = (fields as Array<{
      id: string; label: string; type: string;
      nameAttr?: string; context?: string; options?: string[]
    }>).map((f, i) => {
      const optStr = f.options?.length
        ? ` [choices: ${f.options.slice(0, 8).join(' | ')}]`
        : ''
      const ctx = f.context ? ` (section: ${f.context})` : ''
      return `${i + 1}. id="${f.id}" | label="${f.label}" | type=${f.type}${ctx}${optStr}`
    }).join('\n')

    const prompt = `You are an intelligent job application autofill assistant. Your job is to read a candidate's profile and map each detected form field to the correct profile value.

CANDIDATE PROFILE:
${profileLines}

APPLYING FOR: ${jobTitle || 'a role'} at ${companyName || 'a company'}
${jdText ? `JD CONTEXT: ${jdText.slice(0, 400)}` : ''}

DETECTED FORM FIELDS (scanned from the application page):
${fieldLines}

INSTRUCTIONS:
- For each field, determine the best value from the candidate's profile
- Match intelligently even when labels are phrased differently:
  e.g. "Current CTC (LPA)" → use ctc value
  e.g. "Total work experience (years)" → use exp value
  e.g. "Are you currently employed?" with options [Yes, No] → infer from notice period / title
  e.g. "Willing to relocate?" with options [Yes, No] → answer "Yes" as a safe default
- For select/radio fields: return a value that matches one of the given choices (the filler will fuzzy-match it)
- If you CANNOT map a field from the profile, return null for that field
- NEVER fabricate information not in the profile
- For gender / diversity / EEO questions: return "Prefer not to say" or similar decline option

Return ONLY valid JSON in this exact format:
{
  "answers": [
    { "id": "<field id from above>", "value": "<value from profile or null>" }
  ]
}`

    const completion = await openai.chat.completions.create({
      model: 'openai/gpt-4o-mini',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.1,
      response_format: { type: 'json_object' },
      max_tokens: 1000,
    })

    const raw = completion.choices[0].message.content || '{}'
    const result = JSON.parse(raw)

    return NextResponse.json({ ok: true, answers: result.answers || [] }, { headers: CORS })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'AI error'
    return NextResponse.json({ error: message }, { status: 500, headers: CORS })
  }
}
