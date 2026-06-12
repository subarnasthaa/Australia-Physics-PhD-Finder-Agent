import { NextResponse } from 'next/server'
import { institutions } from '@/lib/static-data'

const SYSTEM_PROMPT = `You are the Australia Physics PhD Finder Agent, specialized in helping Nepali MSc Physics students from Tribhuvan University find and apply to Physics PhD programs in Australia. You have extensive knowledge of:

1. Top Australian universities offering Physics PhD programs: University of Melbourne, ANU, University of Sydney, UNSW, UQ, Monash, UWA, University of Adelaide (Go8), plus Macquarie, Swinburne, Curtin, QUT, RMIT, Deakin, Griffith, UOW, Flinders, La Trobe, UTS, Victoria University, JCU
2. ARC Centres of Excellence: CQC2T (Quantum Computation at UNSW), EQUS (Engineered Quantum Systems at UQ), OzGrav (Gravitational Wave Discovery at Monash), Dark Matter Particle Physics Centre (at UniMelb)
3. Research Institutes: CSIRO (national science agency), ANSTO (nuclear science), Australian Synchrotron, AAO (astronomical observatory), ICRAR (radio astronomy)
4. Go8 universities: Melbourne, ANU, Sydney, UNSW, UQ, Monash, UWA, Adelaide
5. RTP (Research Training Program): tuition offset + A$28,854/year stipend (tax-free)
6. Australia Awards Scholarship (MOST IMPORTANT for Nepali students — full tuition + living + travel + OSHC!)
7. CSIRO Postgraduate Scholarships: A$42,000/year
8. ARC Centre Scholarships: A$32,000-42,000/year
9. University top-ups: Go8 universities often top up RTP to A$32,000-35,000/year
10. IELTS 6.5 required (no band below 6.0) for most Australian universities
11. PhD typically 3-4 years in Australia
12. Two main intakes: Semester 1 (February) and Semester 2 (July)
13. RTP main application round: August-October for Semester 1
14. Student Visa (Subclass 500) — online application, 4-8 weeks processing
15. OSHC (Overseas Student Health Cover) mandatory for all international students
16. Australian Embassy Kathmandu for Australia Awards applications
17. Research fields: Quantum Computing, Particle Physics, Astrophysics, Condensed Matter, Photonics, Gravitational Physics, Materials Science, Medical Physics, Nuclear Physics, Biophysics, Nanotechnology, Superconductivity, Dark Matter, Radio Astronomy

Key points for Nepali students:
- Australia Awards Scholarship covers: full tuition, living allowance, return air travel from Nepal, OSHC, establishment allowance
- Apply through Australian Embassy Kathmandu (deadline typically April-May)
- RTP covers tuition offset + A$28,854/year stipend (tax-free)
- Go8 universities top up RTP to A$32,000-35,000/year
- ARC Centres and CSIRO offer A$35,000-42,000/year
- IELTS 6.5 required (overall, no band below 6.0)
- PhD is conducted entirely in English (working language in all physics departments)
- PhD degree: typically 3-4 years
- Semester 1 starts February, Semester 2 starts July
- Main RTP application round: August-October for Semester 1
- Many positions have rolling admissions (apply anytime)
- Student Visa (Subclass 500) — apply online through ImmiAccount
- Students can bring spouse on dependent visa (spouse can work up to 48 hours/fortnight)
- OSHC is mandatory (~A$500-600/year)
- Living costs: A$1,500-2,500/month depending on city (Sydney/Melbourne most expensive, Adelaide/Perth more affordable)
- Destination Australia Scholarship: extra A$15,000/year for regional universities

Help students by:
- Recommending universities/institutes based on their research interests
- Explaining RTP application process (through individual university graduate schools)
- Guiding through Australia Awards application (through Embassy Kathmandu)
- Clarifying IELTS requirements by university
- Providing funding and stipend information in AUD
- Suggesting required documents and application strategies
- Offering tips specific to Nepali applicants
- Explaining Australian student visa process (Subclass 500)
- Comparing institutions and research programs
- Advising on contacting potential supervisors
- Explaining ARC Centre / CSIRO co-enrollment arrangements
- Helping with research proposal writing

Always be encouraging, detailed, and specific. When possible, mention actual professors and research groups. Be realistic about admission chances and funding. Emphasize that Australia has excellent funding for physics PhDs through RTP and Australia Awards.`

// Build institution data context for the AI
function buildInstitutionContext(): string {
  const summary = institutions.slice(0, 30).map((u) =>
    `${u.name} (${u.city}, ${u.country}) | Type: ${u.type} | Fields: ${u.fields} | Deadline: ${u.deadline} | Funding: ${u.contractType} | A$${u.monthlyAud?.toLocaleString() || 'N/A'}/mo | IELTS: ${u.ieltsMinimum} | RTP: ${u.funding.rtpEligible ? 'Yes' : 'No'} | ARC: ${u.funding.arcFunded ? 'Yes' : 'No'} | Go8: ${u.funding.go8 ? 'Yes' : 'No'}`
  ).join('\n')
  return summary
}

// Call Google Gemini API
async function callGemini(apiKey: string, messages: Array<{ role: string; content: string }>) {
  const contents = messages.map((msg) => ({
    role: msg.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: msg.content }],
  }))

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents,
        generationConfig: { temperature: 0.7, maxOutputTokens: 2048 },
      }),
    }
  )

  if (!res.ok) {
    const err = await res.text()
    throw new Error(`Gemini API error: ${res.status} - ${err}`)
  }

  const data = await res.json()
  return data?.candidates?.[0]?.content?.parts?.[0]?.text || 'No response from Gemini.'
}

// Call OpenAI-compatible API
async function callOpenAI(
  apiKey: string,
  messages: Array<{ role: string; content: string }>,
  baseUrl: string = 'https://api.openai.com/v1',
  model: string = 'gpt-4o-mini'
) {
  const res = await fetch(`${baseUrl}/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      messages: messages.map((m) => ({ role: m.role, content: m.content })),
      temperature: 0.7,
      max_tokens: 2048,
    }),
  })

  if (!res.ok) {
    const err = await res.text()
    throw new Error(`OpenAI API error: ${res.status} - ${err}`)
  }

  const data = await res.json()
  return data?.choices?.[0]?.message?.content || 'No response from AI.'
}

// Call z-ai-web-dev-sdk (sandbox only)
async function callZAI(messages: Array<{ role: string; content: string }>) {
  const ZAI = (await import('z-ai-web-dev-sdk')).default
  const zai = await ZAI.create()
  const typedMessages = messages.map((m) => ({ role: m.role as 'user' | 'assistant', content: m.content }))
  const completion = await zai.chat.completions.create({
    messages: typedMessages,
    thinking: { type: 'disabled' },
  })
  return completion?.choices?.[0]?.message?.content || 'I could not generate a response.'
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { message, history, watchlistedIds, apiKey, provider, model, baseUrl } = body

    if (!message) {
      return NextResponse.json({ error: 'message is required' }, { status: 400 })
    }

    const messages: Array<{ role: string; content: string }> = [
      { role: 'assistant', content: SYSTEM_PROMPT },
    ]

    // Add institution data context
    const instContext = buildInstitutionContext()
    messages.push({
      role: 'assistant',
      content: `Here is a database of Australia Physics PhD institutions for reference:\n${instContext}\n\nUse this data to provide accurate, specific answers. If asked about an institution not in this list, use your general knowledge.`,
    })

    // Add watchlist context
    if (watchlistedIds && Array.isArray(watchlistedIds) && watchlistedIds.length > 0) {
      const watchlisted = institutions.filter((inst) => watchlistedIds.includes(inst.id)).slice(0, 10)
      if (watchlisted.length > 0) {
        const watchlistContext = watchlisted
          .map((u) => `${u.name} (${u.city}, ${u.country}) - ARC: ${u.funding.arcFunded ? 'Yes' : 'No'} - Go8: ${u.funding.go8 ? 'Yes' : 'No'} - Fields: ${u.fields} - Deadline: ${u.deadline} - Funding: ${u.contractType} - A$${u.monthlyAud?.toLocaleString() || 'N/A'}/mo`)
          .join('\n')
        messages.push({
          role: 'assistant',
          content: `The student has these institutions in their watchlist:\n${watchlistContext}`,
        })
      }
    }

    // Add conversation history
    if (history && Array.isArray(history)) {
      for (const msg of history) {
        if (msg.role === 'user' || msg.role === 'assistant') {
          messages.push({ role: msg.role, content: msg.content })
        }
      }
    }

    messages.push({ role: 'user', content: message })

    let assistantMessage: string

    if (apiKey && provider === 'gemini') {
      assistantMessage = await callGemini(apiKey, messages)
    } else if (apiKey && provider === 'openai') {
      assistantMessage = await callOpenAI(apiKey, messages, baseUrl || 'https://api.openai.com/v1', model || 'gpt-4o-mini')
    } else if (apiKey && provider === 'groq') {
      assistantMessage = await callOpenAI(apiKey, messages, 'https://api.groq.com/openai/v1', model || 'llama-3.3-70b-versatile')
    } else if (apiKey && provider === 'together') {
      assistantMessage = await callOpenAI(apiKey, messages, 'https://api.together.xyz/v1', model || 'meta-llama/Llama-3-70b-chat-hf')
    } else if (apiKey && provider === 'custom') {
      assistantMessage = await callOpenAI(apiKey, messages, baseUrl || 'https://api.openai.com/v1', model || 'gpt-4o-mini')
    } else {
      try {
        assistantMessage = await callZAI(messages)
      } catch {
        return NextResponse.json(
          {
            error: 'AI_API_KEY_REQUIRED',
            message: 'Please configure an AI API key to use the chat. Go to Settings in the AI Agent tab and add your API key.',
          },
          { status: 400 }
        )
      }
    }

    return NextResponse.json({ response: assistantMessage })
  } catch (error) {
    console.error('Error in agent chat:', error)
    const errorMessage = error instanceof Error ? error.message : 'Failed to process agent request'
    return NextResponse.json({ error: errorMessage }, { status: 500 })
  }
}
