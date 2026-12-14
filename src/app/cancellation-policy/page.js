import PolicyLayout, {
  PolicySection,
  PolicyList,
} from "@/components/policies/PolicyLayout";

export const metadata = {
  title: "Cancellation Policy | Slotly",
  description:
    "Read Slotly's appointment cancellation, rescheduling and no-show conditions.",
};

export default function CancellationPolicy() {
  return (
    <PolicyLayout
      title="Cancellation Policy"
      description="Understand appointment cancellation conditions, rescheduling rules and customer responsibilities when cancelling a booking through Slotly."
    >
      <PolicySection title="1. Introduction">
        <p>
          Slotly provides an online appointment booking platform
          connecting customers with independent businesses and
          service providers.
        </p>

        <p>
          This policy explains the conditions and procedures for
          cancelling or rescheduling appointments booked through
          Slotly.
        </p>
      </PolicySection>

      <PolicySection title="2. Customer-Initiated Cancellation">
        <p>
          Customers may cancel confirmed appointments subject to
          the following conditions:
        </p>

        <PolicyList
          items={[
            <>
              <strong>At least 24 hours before the appointment:</strong>{" "}
              Customers are eligible for a full refund of the amount
              paid for the appointment, subject to verification,
              applicable law and disclosed exceptions.
            </>,
            <>
              <strong>Less than 24 hours before the appointment:</strong>{" "}
              Cancellations are generally non-refundable where this
              condition was disclosed before booking.
            </>,
            <>
              <strong>Exceptional circumstances:</strong> Customers
              may submit a request for review. A review does not
              guarantee a refund.
            </>,
          ]}
        />

        <p>
          Cancellation must be successfully recorded through the
          Slotly platform or acknowledged by an official support
          channel. Please retain your cancellation confirmation.
        </p>
      </PolicySection>

      <PolicySection title="3. How to Cancel an Appointment">
        <PolicyList
          ordered
          items={[
            "Log in to your Slotly customer account.",
            "Open your appointment or booking history.",
            "Select the appointment you wish to cancel.",
            "Choose the cancellation option, if available.",
            "Review the applicable cancellation conditions.",
            "Confirm your cancellation request.",
          ]}
        />

        <p>
          If self-service cancellation is unavailable, contact
          Slotly support or the relevant service provider using
          the official contact details.
        </p>
      </PolicySection>

      <PolicySection title="4. No-Show Policy">
        <p>
          A customer who does not attend a confirmed appointment
          and has not cancelled it in advance may be treated as
          a no-show.
        </p>

        <p>
          No-show appointments are generally non-refundable where
          the no-show condition was disclosed before booking,
          subject to applicable law and the circumstances of the case.
        </p>
      </PolicySection>

      <PolicySection title="5. Cancellation by the Service Provider">
        <p>
          If the service provider cancels a confirmed appointment
          or is unable to provide the booked service, the customer
          is eligible for a full refund of the amount paid for
          the affected appointment.
        </p>

        <p>
          Slotly will notify the customer where it receives the
          cancellation information and will initiate the refund
          through the original payment method wherever supported.
        </p>
      </PolicySection>

      <PolicySection title="6. Rescheduling">
        <p>
          Rescheduling depends on available appointment slots and
          the options enabled for the booking.
        </p>

        <p>
          A rescheduled appointment is not complete until it is
          confirmed by the platform or service provider.
        </p>

        <p>
          If an appointment is rescheduled, the cancellation window
          will be calculated against the currently confirmed
          appointment time unless the platform displays a different
          rule.
        </p>
      </PolicySection>

      <PolicySection title="7. Advance Payments">
        <p>
          Where a business allows advance payments, cancellation
          and refund conditions apply to the advance amount actually
          paid.
        </p>

        <p>
          Any remaining balance is not due unless the service is
          delivered or the disclosed booking terms otherwise
          require payment.
        </p>
      </PolicySection>

      <PolicySection title="8. Full Payments">
        <p>
          Where customers pay the complete service amount at
          booking, an eligible refund will cover the amount paid
          for the affected appointment, subject to applicable
          law and clearly disclosed lawful conditions.
        </p>
      </PolicySection>

      <PolicySection title="9. Cancellation Confirmation">
        <p>
          A cancellation is considered recorded when the platform
          displays the updated cancellation status or an official
          support channel acknowledges the request.
        </p>

        <p>
          Customers should retain their booking ID and cancellation
          confirmation for future reference.
        </p>
      </PolicySection>

      <PolicySection title="10. Refunds After Cancellation">
        <p>
          Refund eligibility, refund amounts and processing
          procedures are governed by the Slotly Refund Policy.
          Approved refunds are initiated through Cashfree Payments
          wherever applicable and supported.
        </p>
      </PolicySection>

      <PolicySection title="11. Contact">
        <p>Customer Support: [Insert support email]</p>
        <p>Company: Ameya IT Solutions Pvt Ltd</p>
      </PolicySection>
    </PolicyLayout>
  );
}