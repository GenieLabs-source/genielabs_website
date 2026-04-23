'use client'

import { useState } from 'react'

const FAQ_ITEMS = [
  {
    q: 'Does my resume leave my device?',
    a: 'No. All AI processing — including the neural embeddings — runs entirely in your browser. Your resume text never leaves your device or gets sent to any server.',
  },
  {
    q: 'Do I need to enter a key after paying?',
    a: 'No key entry needed. Just sign in with the same Google account you used to pay, and the extension automatically unlocks Pro features. It\'s instant.',
  },
  {
    q: 'What\'s the difference between ATS Score and Recruiter Confidence?',
    a: 'ATS Score simulates how software filters see your resume — keyword density, title match, years of experience, and more. Recruiter Confidence Score uses Neural AI to estimate how a human recruiter would rate your fit, highlighting must-have vs nice-to-have skills with confidence percentages.',
  },
  {
    q: 'Which job boards are supported?',
    a: 'Job Tracker Pro works on 40+ job boards including LinkedIn, Naukri, Greenhouse, Lever, Workday, SmartRecruiters, iCIMS, Taleo, Keka, and more. If the JD is visible on the page, the extension can read it.',
  },
  {
    q: 'What happens if I cancel my subscription?',
    a: 'You keep Pro access until your paid_until date — you\'re never cut off mid-cycle. After that, the extension automatically reverts to the free tier. No data is deleted.',
  },
]

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section className="py-20 px-4 bg-[#111118]">
      <div className="max-w-2xl mx-auto">
        <p className="text-center text-xs font-bold uppercase tracking-widest text-[#7c5aff] mb-4">
          FAQ
        </p>
        <h2 className="text-3xl font-bold text-center mb-12 text-[#f0effe]">
          Common questions
        </h2>

        <div className="flex flex-col gap-3">
          {FAQ_ITEMS.map((item, i) => (
            <div
              key={i}
              className="bg-[#0a0a0f] border border-[#26262f] rounded-2xl overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full text-left px-6 py-4 flex items-center justify-between gap-4 hover:bg-[#111118] transition-colors"
              >
                <span className="font-medium text-[#f0effe] text-sm">{item.q}</span>
                <span className="text-[#7c5aff] text-lg flex-shrink-0">
                  {openIndex === i ? '−' : '+'}
                </span>
              </button>
              {openIndex === i && (
                <div className="px-6 pb-5 text-sm text-[#9b98b8] leading-relaxed border-t border-[#26262f] pt-4">
                  {item.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
