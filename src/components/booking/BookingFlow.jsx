"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { BackButton, ContinueButton } from "./Actions";
import BookingConfirmed from "./BookingConfirmed";
import BookingSummary from "./BookingSummary";
import DateTimeStep from "./DateTime";
import DetailsStep, { validateDetails } from "./DetailsStep";
import { ChevronLeft } from "./icons";
import ProviderStep, { defaultProvider } from "./ProviderStep";
import ReviewStep from "./Review";
import ServiceStep from "./Service";
import Stepper from "./Stepper";

const stepTitles = [
  ["Choose a service", "Pick what you would like to book."],
  ["Choose a provider", "Select your preferred expert or let us assign one."],
  ["Pick a date and time", "Slots shown are available for your selected provider."],
  ["Your details", "We will use these to confirm your booking."],
  ["Review and confirm", "Check everything before you confirm."],
];

export default function BookingFlow({ business, services, providers }) {
  const topRef = useRef(null);

  const [step, setStep] = useState(0);
  const [service, setService] = useState(null);
  const [provider, setProvider] = useState(defaultProvider);
  const [date, setDate] = useState(null);
  const [slot, setSlot] = useState(null);
  const [form, setForm] = useState({ name: "", phone: "", email: "", notes: "" });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [bookingId, setBookingId] = useState(null);

  const scrollTop = () => topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  const goTo = (i) => {
    setStep(i);
    scrollTop();
  };

  const updateField = (key, value) => {
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const canContinue = step === 0 ? !!service : step === 2 ? !!date && !!slot : true;

  const next = () => {
    if (!canContinue || submitting) return;
    if (step === 3) {
      const e = validateDetails(form);
      setErrors(e);
      if (Object.keys(e).length) return;
    }
    if (step === 4) {
      setSubmitting(true);
      // TODO: call your booking API here, then set the real booking id
      setTimeout(() => {
        setBookingId(`BK${Math.floor(100000 + Math.random() * 900000)}`);
        setSubmitting(false);
        scrollTop();
      }, 900);
      return;
    }
    goTo(step + 1);
  };

  const back = () => step > 0 && goTo(step - 1);

  const dateLong = date
    ? date.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" })
    : null;
  const dateShort = date
    ? date.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" })
    : null;

  if (bookingId) {
    return (
      <BookingConfirmed
        business={business}
        service={service}
        provider={provider}
        dateLong={dateLong}
        slot={slot}
        email={form.email}
        bookingId={bookingId}
        customer={bookingResult?.customer_details}
      />
    );
  }

  const renderStep = () => {
    switch (step) {
      case 0:
        return <ServiceStep services={services} selected={service} onSelect={setService} />;
      case 1:
        return (
          <ProviderStep
            providers={providers}
            selected={provider}
            onSelect={(p) => {
              setProvider(p);
              setSlot(null);
            }}
          />
        );
      case 2:
        return (
          <DateTimeStep
            providerId={provider.id}
            date={date}
            slot={slot}
            onDate={(d) => {
              setDate(d);
              setSlot(null);
            }}
            onSlot={setSlot}
          />
        );
      case 3:
        return <DetailsStep form={form} errors={errors} onChange={updateField} />;
      default:
        return (
          <ReviewStep
            service={service}
            provider={provider}
            dateLong={dateLong}
            slot={slot}
            form={form}
            onEdit={goTo}
          />
        );
    }
  };

  const continueLabel = step === 4 ? (submitting ? "Confirming..." : "Confirm booking") : "Continue";
  const continueDisabled = !canContinue || submitting;

  return (
    <main ref={topRef} className="w-full scroll-mt-4 bg-[#f6f8fc] pb-28 lg:pb-12">
      <div className="mx-auto w-full max-w-[1628px] px-4 pt-5 sm:px-6 sm:pt-8 lg:px-20">
        <Link href="/" className="inline-flex items-center gap-1 text-sm font-medium text-slate-500 hover:text-[#134a8e]">
          <ChevronLeft /> Back to home
        </Link>
        <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">Book your appointment</h1>

        <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_360px] lg:items-start lg:gap-6">
          <div className="min-w-0 space-y-4">
            <Stepper step={step} onGo={goTo} />

            <section className="rounded-md border border-[#DAE2EC] bg-white p-4 sm:p-6">
              <h2 className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl">{stepTitles[step][0]}</h2>
              <p className="mb-5 mt-0.5 text-sm text-slate-500">{stepTitles[step][1]}</p>

              {renderStep()}

              {/* Desktop actions */}
              <div className="mt-6 hidden items-center justify-between gap-3 border-t border-slate-100 pt-5 lg:flex">
                <div>{step > 0 && <BackButton onClick={back} />}</div>
                <ContinueButton
                  onClick={next}
                  disabled={continueDisabled}
                  label={continueLabel}
                  className="min-w-[160px]"
                />
              </div>
            </section>
          </div>

          <BookingSummary
            business={business}
            service={service}
            provider={provider}
            dateShort={dateShort}
            slot={slot}
          />
        </div>
      </div>

      {/* Mobile and tablet action bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#DAE2EC] bg-white px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 shadow-[0_-6px_16px_-10px_rgba(19,74,142,0.35)] lg:hidden">
        <div className="mx-auto flex max-w-3xl items-center gap-3">
          <div className="min-w-0 flex-1 leading-tight">
            <p className="text-[11px] text-slate-500">Total</p>
            <p className="truncate text-lg font-bold text-slate-900">
              ₹{(service?.price ?? 0).toLocaleString("en-IN")}
            </p>
          </div>
          {step > 0 && <BackButton onClick={back} className="px-3" />}
          <ContinueButton onClick={next} disabled={continueDisabled} label={continueLabel} />
        </div>
      </div>
    </main>
  );
}