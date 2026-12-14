import PolicyLayout, {
  PolicySection,
  PolicyList,
} from "@/components/policies/PolicyLayout";

export const metadata = {
  title: "Privacy Policy | Slotly",
  description:
    "Learn how Slotly collects, uses, stores and protects customer information.",
};

export default function PrivacyPolicy() {
  return (
    <PolicyLayout
      title="Privacy Policy"
      description="This policy explains how Ameya IT Solutions Pvt Ltd collects, uses, stores, processes and shares personal information when you use Slotly."
    >
      <PolicySection title="1. Introduction">
        <p>
          Ameya IT Solutions Pvt Ltd operates Slotly, an online
          appointment booking and business management platform.
          This Privacy Policy applies to information collected
          through the Slotly website, application, customer support
          and related booking services.
        </p>
      </PolicySection>

      <PolicySection title="2. Information We Collect">
        <p>We may collect the following categories of information:</p>

        <PolicyList
          items={[
            <>
              <strong>Customer information:</strong> Name, mobile number,
              email address, account information, appointment history
              and preferences you choose to provide.
            </>,
            <>
              <strong>Booking information:</strong> Selected business,
              branch, service, staff member, appointment date and time,
              cancellations and booking communications.
            </>,
            <>
              <strong>Payment information:</strong> Order IDs, payment
              transaction references, payment status, refund references
              and dispute information.
            </>,
            <>
              <strong>Technical information:</strong> IP address,
              device and browser information, operating system,
              login activity, platform usage and security logs.
            </>,
            <>
              <strong>Support information:</strong> Messages, complaints,
              reviews, attachments and information provided when
              contacting our support team.
            </>,
          ]}
        />
      </PolicySection>

      <PolicySection title="3. How We Use Your Information">
        <p>We use information for the following purposes:</p>

        <PolicyList
          items={[
            "Creating, authenticating and managing customer accounts.",
            "Displaying businesses, services, prices and appointment availability.",
            "Processing and verifying bookings, payments, cancellations and refunds.",
            "Sharing relevant booking details with the selected service provider.",
            "Sending booking confirmations, reminders and service-related notifications.",
            "Providing customer support and resolving complaints.",
            "Preventing fraud and unauthorized activity.",
            "Maintaining platform security and improving our services.",
            "Meeting applicable legal and regulatory obligations.",
          ]}
        />
      </PolicySection>

      <PolicySection title="4. Sharing of Information">
        <p>
          We may share relevant information with the following
          parties when necessary:
        </p>

        <PolicyList
          items={[
            "The selected business and branch for appointment management and service fulfilment.",
            "Cashfree Payments and relevant banks or payment networks for payment processing, verification, refunds and dispute handling.",
            "Authorized communication, hosting, analytics, security and technology providers.",
            "Government, law-enforcement, regulatory or judicial authorities where required by law or valid legal process.",
          ]}
        />

        <p>
          We do not authorize service providers to use your information
          for unrelated purposes or to sell your personal information.
        </p>
      </PolicySection>

      <PolicySection title="5. Service Provider Access">
        <p>
          The selected service provider receives information reasonably
          necessary to manage and fulfil your booking, such as your
          name, contact details, selected service, appointment time
          and booking status.
        </p>

        <p>
          Service providers are expected to use this information
          for legitimate appointment fulfilment and related support,
          protect it and comply with applicable data protection
          obligations.
        </p>
      </PolicySection>

      <PolicySection title="6. Payment Security">
        <p>
          Online payments are processed through Cashfree Payments
          and its authorized payment infrastructure, subject to
          applicable arrangements.
        </p>

        <p>
          Slotly does not intentionally store complete card numbers
          or CVV information on its servers. Payment credentials
          are handled by the payment provider.
        </p>
      </PolicySection>

      <PolicySection title="7. Data Security">
        <p>
          We use reasonable technical and organizational safeguards
          designed to protect personal information against
          unauthorized access, alteration, disclosure or destruction.
        </p>

        <p>
          However, no internet transmission or electronic storage
          system can be guaranteed to be completely secure.
          Customers should protect their account credentials and
          report suspected misuse promptly.
        </p>
      </PolicySection>

      <PolicySection title="8. Data Retention">
        <p>
          We retain personal information for as long as reasonably
          necessary for account and booking operations, customer
          support, payment reconciliation, refunds, dispute resolution,
          fraud prevention and legal compliance.
        </p>

        <p>
          Certain records may be retained longer where required by
          law or necessary to establish, exercise or defend legal claims.
        </p>
      </PolicySection>

      <PolicySection title="9. Your Privacy Rights">
        <p>
          Subject to applicable law, you may request access to,
          correction of or erasure of eligible personal information.
          You may also withdraw consent where processing is based
          on consent and exercise other rights available under
          applicable law.
        </p>

        <p>
          We may need to verify your identity before acting on
          a request and may retain information where legally required.
        </p>
      </PolicySection>

      <PolicySection title="10. Cookies and Similar Technologies">
        <p>
          Slotly may use cookies and similar technologies to maintain
          sessions, remember preferences, support security, understand
          platform usage and improve website functionality.
        </p>

        <p>
          You may manage cookies through browser settings and any
          preference controls made available on the platform.
          Disabling certain cookies may affect platform functionality.
        </p>
      </PolicySection>

      <PolicySection title="11. Children's Information">
        <p>
          Slotly is not intended to collect personal information
          from children in a manner that violates applicable law.
          Where a service or account involves a child, required
          parent or legal guardian involvement and consent must
          be obtained in accordance with applicable law.
        </p>
      </PolicySection>

      <PolicySection title="12. Cross-Border Processing">
        <p>
          Some service providers or technology infrastructure may
          process or store information outside your state or country.
          Where this occurs, we will handle such processing in
          accordance with applicable data protection requirements.
        </p>
      </PolicySection>

      <PolicySection title="13. Policy Updates">
        <p>
          We may update this Privacy Policy periodically. The latest
          version will be published on the Slotly platform with its
          effective or updated date. Material changes may be
          communicated through appropriate platform channels.
        </p>
      </PolicySection>

      <PolicySection title="14. Privacy Contact">
        <p>
          Privacy Contact: [Insert privacy email]
        </p>
        <p>Company: Ameya IT Solutions Pvt Ltd</p>
        <p>Registered Address: [Insert registered office address]</p>
      </PolicySection>
    </PolicyLayout>
  );
}