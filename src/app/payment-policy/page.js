import PolicyLayout, {
  PolicySection,
  PolicyList,
} from "@/components/policies/PolicyLayout";

export const metadata = {
  title: "Payment Policy | Slotly",
  description:
    "Learn about Slotly payment methods, Cashfree payment verification and appointment confirmation.",
};

export default function PaymentPolicy() {
  return (
    <PolicyLayout
      title="Payment Policy"
      description="Understand how payments are accepted, verified and processed through Slotly using Cashfree Payments."
    >
      <PolicySection title="1. Introduction">
        <p>
          This Payment Policy explains how payments are accepted,
          verified and processed through Slotly.
        </p>

        <p>
          Slotly uses Cashfree Payments for online payment processing
          and its approved marketplace payment infrastructure for
          eligible business transactions.
        </p>
      </PolicySection>

      <PolicySection title="2. Payment Service Provider">
        <p>
          Cashfree Payments is Slotly's payment service provider,
          subject to applicable merchant arrangements, marketplace
          approval and activation.
        </p>

        <p>
          Payment processing and supported payment options are
          subject to the payment provider's terms, transaction
          eligibility and availability.
        </p>
      </PolicySection>

      <PolicySection title="3. Accepted Payment Methods">
        <p>
          Subject to Cashfree activation and availability, customers
          may be able to pay using:
        </p>

        <PolicyList
          items={[
            "UPI",
            "Credit cards",
            "Debit cards",
            "Net banking",
            "Other payment methods supported by Cashfree.",
          ]}
        />

        <p>
          The payment methods displayed during checkout are the
          methods available for that particular transaction.
        </p>
      </PolicySection>

      <PolicySection title="4. Payment Options">
        <p>
          Depending on the selected business and service configuration,
          customers may be offered the following payment options:
        </p>

        <h3 className="font-semibold text-slate-800">
          Full Payment
        </h3>
        <p>
          Customers may be required to pay the complete displayed
          service amount when booking an appointment.
        </p>

        <h3 className="font-semibold text-slate-800">
          Advance Payment
        </h3>
        <p>
          Businesses may enable advance payments. The required
          advance amount or percentage will be displayed before
          payment confirmation.
        </p>

        <h3 className="font-semibold text-slate-800">
          Remaining Balance
        </h3>
        <p>
          Any remaining amount must be paid according to the payment
          conditions disclosed by the respective business.
        </p>
      </PolicySection>

      <PolicySection title="5. Amount Payable and Additional Charges">
        <p>
          The amount payable through Slotly will be displayed
          before you authorize payment.
        </p>

        <p>
          Any applicable customer-facing fees or additional charges
          collected through the platform will be disclosed before
          payment confirmation.
        </p>

        <p>
          Applicable taxes, where charged, should be reflected in
          the price or invoice information made available to you.
        </p>
      </PolicySection>

      <PolicySection title="6. Payment Verification">
        <p>
          A payment is considered successful only after confirmation
          through the authorized payment provider and verification
          by Slotly's systems.
        </p>

        <p>
          Slotly uses verified payment responses and server-side
          transaction verification to update booking payment status.
        </p>

        <p className="font-semibold text-slate-800">
          A bank debit notification, UPI application screen,
          payment screenshot or browser redirect alone does not
          establish successful payment.
        </p>
      </PolicySection>

      <PolicySection title="7. Appointment Confirmation">
        <p>
          Appointments requiring online payment will be confirmed
          only after the required payment amount has been successfully
          verified and the booking is accepted according to Slotly's
          booking process.
        </p>

        <p>
          Customers should check their booking confirmation and
          retain the appointment ID and payment reference.
        </p>
      </PolicySection>

      <PolicySection title="8. Pending, Failed or Timed-Out Payments">
        <p>
          If a payment is pending, failed or times out, customers
          should verify the transaction status with their bank
          or payment application and check the booking status
          on Slotly before retrying.
        </p>

        <p>
          If an amount has been deducted but the booking is not
          confirmed, contact Slotly support with your transaction
          ID, order ID, amount, date and payment method.
        </p>
      </PolicySection>

      <PolicySection title="9. Duplicate Payments">
        <p>
          If you believe you have paid more than once for the same
          booking, report the relevant transaction references
          to Slotly support.
        </p>

        <p>
          Verified duplicate payments will be handled through
          the applicable refund or reversal process.
        </p>
      </PolicySection>

      <PolicySection title="10. Payment Security">
        <p>
          Online payments are processed through the authorized
          payment provider's infrastructure.
        </p>

        <p>
          Slotly does not intentionally store complete card numbers,
          CVV numbers or other sensitive card authentication
          credentials on its servers.
        </p>

        <p>
          Customers should use only the official Slotly checkout
          flow and never disclose passwords, OTPs, UPI PINs,
          card PINs or CVVs to anyone.
        </p>
      </PolicySection>

      <PolicySection title="11. Platform Commission">
        <p>
          Slotly charges a 10% platform commission on eligible
          completed appointment transactions, as agreed with
          participating businesses.
        </p>

        <p>
          This commission is a business-side charge and is not
          an additional customer fee unless a separate customer-facing
          charge is expressly disclosed before checkout.
        </p>
      </PolicySection>

      <PolicySection title="12. Refunds and Payment Reversals">
        <p>
          Refunds are governed by the Slotly Cancellation and
          Refund Policy.
        </p>

        <p>
          Eligible refunds will be initiated through Cashfree
          Payments and returned through the original payment
          method wherever supported.
        </p>
      </PolicySection>

      <PolicySection title="13. Chargebacks and Payment Disputes">
        <p>
          If you believe a payment was unauthorized or incorrectly
          processed, contact Slotly promptly and, where appropriate,
          your bank or payment provider.
        </p>

        <p>
          Slotly may provide relevant booking, transaction and
          communication records to Cashfree, the relevant bank
          or payment provider to investigate and respond to a
          payment dispute.
        </p>
      </PolicySection>

      <PolicySection title="14. Payment Support">
        <p>Payment Support: [Insert support email]</p>
        <p>Company: Ameya IT Solutions Pvt Ltd</p>
      </PolicySection>
    </PolicyLayout>
  );
}