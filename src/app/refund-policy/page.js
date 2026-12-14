import PolicyLayout, {
  PolicySection,
  PolicyList,
} from "@/components/policies/PolicyLayout";

export const metadata = {
  title: "Refund Policy | Slotly",
  description:
    "Understand Slotly refund eligibility, payment reversals and refund processing.",
};

export default function RefundPolicy() {
  return (
    <PolicyLayout
      title="Refund Policy"
      description="This policy explains refund eligibility, duplicate payments, failed transactions and the process for receiving refunds for appointments booked through Slotly."
    >
      <PolicySection title="1. Introduction">
        <p>
          Slotly provides an online appointment booking platform
          connecting customers with independent service providers.
          This Refund Policy explains how refunds are reviewed
          and processed for payments made through the platform.
        </p>
      </PolicySection>

      <PolicySection title="2. Refund Eligibility">
        <p>
          Customers may be eligible for a refund in the following
          circumstances:
        </p>

        <PolicyList
          items={[
            "A confirmed appointment is cancelled at least 24 hours before its scheduled start time.",
            "The service provider cancels the appointment or is unable to provide the booked service.",
            "A duplicate payment is verified for the same booking.",
            "A payment is deducted but the appointment is not confirmed and the transaction is verified as unsuccessful or not captured.",
            "Another refund situation is approved under applicable law or the disclosed booking conditions.",
          ]}
        />
      </PolicySection>

      <PolicySection title="3. Customer Cancellation Refunds">
        <p>
          Customers who cancel a confirmed appointment at least
          24 hours before the scheduled appointment time are
          eligible for a full refund of the amount paid, subject
          to verification, applicable law and disclosed exceptions.
        </p>

        <p>
          Cancellations made less than 24 hours before the
          appointment are generally non-refundable where this
          condition was disclosed before booking.
        </p>
      </PolicySection>

      <PolicySection title="4. No-Show Refunds">
        <p>
          If a customer does not attend a confirmed appointment
          and does not cancel in advance, the booking may be
          treated as a no-show.
        </p>

        <p>
          No-show appointments are generally non-refundable
          where this condition was disclosed before booking,
          subject to applicable law and the circumstances of the case.
        </p>
      </PolicySection>

      <PolicySection title="5. Business-Initiated Cancellation">
        <p>
          If a service provider cancels a confirmed appointment
          or is unable to provide the booked service, the customer
          is eligible for a full refund of the amount paid for
          the affected appointment.
        </p>

        <p>
          The refund will be initiated through the original
          payment method wherever supported.
        </p>
      </PolicySection>

      <PolicySection title="6. Advance Payment Refunds">
        <p>
          Where a customer pays an advance amount during booking,
          refund eligibility applies to the advance amount actually
          paid under the applicable cancellation conditions.
        </p>

        <p>
          Any remaining balance is not due unless the service is
          delivered or the disclosed booking terms otherwise
          require payment.
        </p>
      </PolicySection>

      <PolicySection title="7. Full Payment Refunds">
        <p>
          Where a customer pays the complete service amount at
          the time of booking, eligible refunds will cover the
          amount paid for the affected appointment, subject to
          applicable law and disclosed conditions.
        </p>
      </PolicySection>

      <PolicySection title="8. Duplicate Payments">
        <p>
          If a customer is charged more than once for the same
          booking, the transactions will be investigated using
          the relevant payment references.
        </p>

        <p>
          Verified duplicate payments that are not applied to
          another valid booking will be refunded through the
          applicable payment-provider process.
        </p>
      </PolicySection>

      <PolicySection title="9. Payment Deducted but Booking Not Confirmed">
        <p>
          If your bank or payment application shows a debit but
          Slotly does not show a confirmed appointment, contact
          customer support with your transaction reference.
        </p>

        <p>
          Slotly will verify the transaction with the payment
          provider. If the transaction is confirmed as unsuccessful
          or not captured, it will be handled through the applicable
          reversal or refund process.
        </p>
      </PolicySection>

      <PolicySection title="10. Refund Method">
        <p>
          Approved refunds will be initiated through Cashfree
          Payments and, wherever supported, returned to the
          original payment method.
        </p>

        <p>
          The applicable payment-provider and marketplace
          arrangements will be followed when a payment has
          already been split or settled between Slotly and
          a service provider.
        </p>
      </PolicySection>

      <PolicySection title="11. Refund Processing Time">
        <p>
          Approved refunds will be initiated as soon as reasonably
          practicable.
        </p>

        <p>
          The time taken for the amount to appear in your account
          depends on the payment method, issuing bank, card network,
          UPI participant and payment provider. Slotly cannot
          guarantee an exact credit date.
        </p>

        <p>
          A refund reference or status will be shared where available.
        </p>
      </PolicySection>

      <PolicySection title="12. Refund Follow-Up">
        <p>
          If your refund has not appeared within the timeline
          communicated by your bank or payment provider, contact
          Slotly support with the following information:
        </p>

        <PolicyList
          items={[
            "Booking or appointment ID.",
            "Original payment transaction reference.",
            "Refund reference, if available.",
            "Refund amount.",
            "Transaction date and payment method.",
          ]}
        />

        <p>
          Never share your password, OTP, UPI PIN, card PIN or CVV
          in a support request.
        </p>
      </PolicySection>

      <PolicySection title="13. Refund Disputes">
        <p>
          If you disagree with a refund decision, submit a complaint
          through the official Slotly support channel with your
          booking details and supporting information.
        </p>

        <p>
          Nothing in this policy limits rights or remedies available
          under applicable consumer protection laws.
        </p>
      </PolicySection>

      <PolicySection title="14. Contact">
        <p>Customer Support: [Insert support email]</p>
        <p>Company: Ameya IT Solutions Pvt Ltd</p>
      </PolicySection>
    </PolicyLayout>
  );
}