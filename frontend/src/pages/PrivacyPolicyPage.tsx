import { company, CONTACT_PLACEHOLDER } from '../data/company'
import { LegalPage } from './LegalPage'

export function PrivacyPolicyPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Privacy Policy"
      description="Read the draft privacy policy for the Neuro Dynamic Infotronics website."
      path="/privacy-policy"
    >
      <section>
        <h2 className="text-xl font-semibold text-navy dark:text-white">1. Introduction</h2>
        <p className="mt-2">
          This Privacy Policy explains how {company.name} may collect, use, and protect information submitted through
          this website. This document is a working draft and should be reviewed before launch.
        </p>
      </section>
      <section>
        <h2 className="text-xl font-semibold text-navy dark:text-white">2. Information we may collect</h2>
        <p className="mt-2">
          If you contact us or request a quotation, we may receive your name, email address, phone number, company
          details, and project information. The current website forms do not accept file attachments.
        </p>
      </section>
      <section>
        <h2 className="text-xl font-semibold text-navy dark:text-white">3. How information may be used</h2>
        <p className="mt-2">
          Submitted information is intended to respond to enquiries and prepare project discussions. Website content is
          managed statically. Form submissions are stored so the enquiry can be reviewed, and email notification is sent
          when mail delivery is configured.
        </p>
      </section>
      <section>
        <h2 className="text-xl font-semibold text-navy dark:text-white">4. Contact</h2>
        <p className="mt-2">
          Privacy questions can be sent to {company.email ?? CONTACT_PLACEHOLDER}.
        </p>
      </section>
    </LegalPage>
  )
}
