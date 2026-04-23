import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <main className="pt-16 px-4 py-24">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold text-[#f0effe] mb-2">Privacy Policy</h1>
          <p className="text-sm text-[#55526e] mb-12">Last updated: April 2026</p>

          <div className="flex flex-col gap-10 text-[#9b98b8] leading-relaxed">

            <section>
              <h2 className="text-lg font-semibold text-[#f0effe] mb-3">1. Overview</h2>
              <p>GenieLabs (&quot;we&quot;, &quot;our&quot;, &quot;us&quot;) builds privacy-first Chrome extensions. This policy explains how Job Genie collects, uses, and protects your information.</p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-[#f0effe] mb-3">2. Data We Collect</h2>
              <ul className="list-disc pl-5 flex flex-col gap-2">
                <li><strong className="text-[#f0effe]">Resume text</strong> — Stored locally in your browser using <code className="text-xs bg-[#111118] px-1 py-0.5 rounded">chrome.storage</code>. Never uploaded to our servers.</li>
                <li><strong className="text-[#f0effe]">Job details</strong> — Job title, company, JD text, and URL extracted from job pages. Saved to your own Google Sheet via the Google Sheets API.</li>
                <li><strong className="text-[#f0effe]">Google account email</strong> — Used only for Google Sheets OAuth authentication. We do not store your Google credentials.</li>
                <li><strong className="text-[#f0effe]">AI scoring</strong> — All AI processing (Jina embeddings) runs entirely in your browser. No resume data is sent to any external AI service.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-[#f0effe] mb-3">3. Data We Do Not Collect</h2>
              <ul className="list-disc pl-5 flex flex-col gap-2">
                <li>We do not collect browsing history</li>
                <li>We do not sell or share your data with third parties</li>
                <li>We do not run ads or use analytics trackers</li>
                <li>We do not store your resume on any server</li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-[#f0effe] mb-3">4. Google Sheets Integration</h2>
              <p>Job Genie requests OAuth permission to write to Google Sheets. This permission is used only to create and append rows to your job tracking spreadsheet. We request the minimum required scope (<code className="text-xs bg-[#111118] px-1 py-0.5 rounded">spreadsheets</code>) and do not access any other Google data.</p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-[#f0effe] mb-3">5. Data Retention</h2>
              <p>All extension data is stored in your browser&apos;s local storage. You can clear it at any time by uninstalling the extension or clearing extension data in Chrome settings. We retain no copies server-side.</p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-[#f0effe] mb-3">6. Children&apos;s Privacy</h2>
              <p>Job Genie is not intended for users under 13 years of age. We do not knowingly collect data from children.</p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-[#f0effe] mb-3">7. Changes to This Policy</h2>
              <p>We may update this policy as new features are added. The &quot;Last updated&quot; date at the top will reflect any changes. Continued use of the extension after updates constitutes acceptance.</p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-[#f0effe] mb-3">8. Contact</h2>
              <p>Questions about this policy? Email us at <a href="mailto:support.genielabs@gmail.com" className="text-[#7c5aff] hover:text-[#9b7dff]">support.genielabs@gmail.com</a></p>
            </section>

          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
