import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function TermsPage() {
  return (
    <>
      <Navbar />
      <main className="pt-16 px-4 py-24">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold text-[#f0effe] mb-2">Terms &amp; Conditions</h1>
          <p className="text-sm text-[#55526e] mb-12">Last updated: April 2026</p>

          <div className="flex flex-col gap-10 text-[#9b98b8] leading-relaxed">

            <section>
              <h2 className="text-lg font-semibold text-[#f0effe] mb-3">1. Acceptance of Terms</h2>
              <p>By installing or using any GenieLabs product (&quot;Job Genie&quot; or related extensions), you agree to these Terms &amp; Conditions. If you do not agree, please uninstall the extension.</p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-[#f0effe] mb-3">2. Use of the Extension</h2>
              <ul className="list-disc pl-5 flex flex-col gap-2">
                <li>Job Genie is provided for personal, non-commercial use.</li>
                <li>You may not reverse engineer, copy, or redistribute the extension.</li>
                <li>You may not use the extension to scrape, harvest, or aggregate data from job platforms in violation of those platforms&apos; terms.</li>
                <li>You are responsible for the accuracy of the resume and profile data you enter.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-[#f0effe] mb-3">3. Intellectual Property</h2>
              <p>All content, code, and branding associated with GenieLabs and Job Genie are the property of GenieLabs. You may not use our name, logo, or assets without written permission.</p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-[#f0effe] mb-3">4. Disclaimer of Warranties</h2>
              <p>Job Genie is provided &quot;as is&quot; without warranties of any kind. We do not guarantee that ATS scores reflect actual ATS system results. Scores are estimates based on our simulation logic and should be used as guidance only.</p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-[#f0effe] mb-3">5. Limitation of Liability</h2>
              <p>GenieLabs shall not be liable for any indirect, incidental, or consequential damages arising from the use of our products, including job application outcomes.</p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-[#f0effe] mb-3">6. Third-Party Services</h2>
              <p>Job Genie integrates with Google Sheets (via Google OAuth) and uses the Jina AI embedding model (running locally). Your use of these third-party services is governed by their respective terms.</p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-[#f0effe] mb-3">7. Termination</h2>
              <p>We reserve the right to discontinue or modify any GenieLabs product at any time. You may stop using the extension at any time by uninstalling it.</p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-[#f0effe] mb-3">8. Governing Law</h2>
              <p>These terms are governed by the laws of India. Any disputes shall be resolved in the courts of India.</p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-[#f0effe] mb-3">9. Contact</h2>
              <p>Questions? Email us at <a href="mailto:support.genielabs@gmail.com" className="text-[#7c5aff] hover:text-[#9b7dff]">support.genielabs@gmail.com</a></p>
            </section>

          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
