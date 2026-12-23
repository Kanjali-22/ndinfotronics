import { company, CONTACT_PLACEHOLDER } from '../data/company'
import { LegalPage } from './LegalPage'

export function TermsPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Terms & Conditions"
      description="Read the draft terms and conditions for the Neuro Dynamic Infotronics website."
      path="/terms"
    >
      <section>
        <h2 className="text-xl font-semibold text-navy dark:text-white">1. Website use</h2>
        <p className="mt-2">
          These Terms & Conditions describe the intended use of the {company.name} website. This is placeholder legal
          text and must be reviewed before the website is published.
        </p>
      </section>
      <section>
        <h2 className="text-xl font-semibold text-navy dark:text-white">2. Informational content</h2>
        <p className="mt-2">
          Service descriptions and sample portfolio items on this website are provided for general information. Sample
          projects and placeholder testimonials, when shown, are examples and not claims of completed client work.
        </p>
      </section>
      <section>
        <h2 className="text-xl font-semibold text-navy dark:text-white">3. Enquiries</h2>
        <p className="mt-2">
          Submitting a contact or quotation form does not create a contract. Project scope, timelines, and commercial
          terms will be confirmed separately in writing.
        </p>
      </section>
      <section>
        <h2 className="text-xl font-semibold text-navy dark:text-white">4. Contact</h2>
        <p className="mt-2">Questions about these terms can be sent to {company.email ?? CONTACT_PLACEHOLDER}.</p>
      </section>
    </LegalPage>
  )
}
