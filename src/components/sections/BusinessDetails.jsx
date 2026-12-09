"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  BookingSummary,
  BookingMobileGallery,
  Service,
  Provider,
  DateTime,
  OurDetails,
  Review,
  LoginModal,
  BookingReceipt
} from "..";
import useBookingPage from "@/hook/useBookingPage";

const steps = [
  "Service",
  "Provider",
  "Date & time",
  "Your details",
  "Review",
];

const headings = [
  "Choose a service",
  "Choose a provider",
  "Pick a date and time",
  "Your details",
  "Review and confirm",
];
const descriptions = [
  "Pick what you would like to book.",
  "Select your preferred expert.",
  "Select an available date and time.",
  "We will use these details to confirm your booking.",
  "Check everything before confirming.",
];
export default function BookingPageDetails({
  branchId,
  initialData,
  onConfirmBooking,
}) {
  const booking = useBookingPage({
    branchId,
    initialData,
    onConfirmBooking,
  });

  const {
    step,
    goTo,
    next,
    back,
    canContinue,

    business,
    services,
    service,
    selectedService,
    selectService,

    provider,
    providers,
    selectProvider,
    staffLoading,
    staffError,

    date,
    dateLong,
    dateShort,
    selectDate,

    slot,
    setSlot,
    slots,
    slotsLoading,
    slotsError,

    form,
    errors,
    updateForm,

    total,
    bookingError,
    submitting,

    isLoginOpen,
    closeLogin,
    handleLoginSuccess,
    bookingResult,
    money,
    formatTime,
  } = booking;

  // Receipt popup: opens automatically when a booking succeeds
  const [receiptOpen, setReceiptOpen] = useState(false);

  useEffect(() => {
    setReceiptOpen(!!bookingResult);
  }, [bookingResult]);

  // Render current booking step
  const renderStep = () => {
    switch (step) {
      case 0:
        return (
          <Service
            services={services}
            selected={service}
            onSelect={selectService}
          />
        );

      case 1:
        return (
          <Provider
            providers={providers}
            selected={provider}
            loading={staffLoading}
            error={staffError}
            onSelect={selectProvider}
          />
        );

      case 2:
        return (
          <DateTime
            date={date}
            slot={slot}
            slots={slots}
            loading={slotsLoading}
            error={slotsError}
            onDateChange={selectDate}
            onSlotChange={setSlot}
            formatTime={formatTime}
          />
        );

      case 3:
        return (
          <OurDetails
            form={form}
            errors={errors}
            onChange={updateForm}
          />
        );

      case 4:
        return (
          <Review
            service={selectedService}
            provider={provider}
            date={dateLong}
            slot={slot ? formatTime(slot) : ""}
            form={form}
            onEdit={goTo}
            money={money}
            formatTime={formatTime}
          />
        );

      default:
        return null;
    }
  };

  return (
    <main className="w-full bg-[#f6f8fc] pb-28 lg:pb-12">
      <div className="mx-auto w-full max-w-[1628px] px-4 pt-5 sm:px-6 sm:pt-8 lg:px-20">
        {/* Back to home */}
        <Link
          href="/"
          className="text-sm font-medium text-slate-500 hover:text-[#134a8e]"
        >
          ← Back to home
        </Link>
        <BookingMobileGallery
          images={business.images}
          name={business.business_name}
        />

        {/* Page title */}
        <h1 className="mt-3 text-2xl font-bold text-slate-900 sm:text-3xl">
          Book your appointment
        </h1>

        <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_360px] lg:items-start lg:gap-6">
          {/* Main content */}
          <div className="min-w-0 space-y-4">
            {/* Stepper */}
            <div className="rounded-md border border-[#DAE2EC] bg-white p-4 sm:p-5">
              <ol className="hidden items-center sm:flex">
                {steps.map((label, index) => (
                  <li
                    key={label}
                    className={`flex items-center ${index < steps.length - 1 ? "flex-1" : ""
                      }`}
                  >
                    <button
                      type="button"
                      disabled={index > step}
                      onClick={() => goTo(index)}
                      className="cursor-pointer flex items-center gap-2 disabled:cursor-default"
                    >
                      <span
                        className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${index <= step
                          ? "bg-[#134a8e] text-white"
                          : "bg-slate-100 text-slate-400"
                          }`}
                      >
                        {index < step ? "✓" : index + 1}
                      </span>

                      <span className="cursor-pointer whitespace-nowrap text-sm font-semibold">
                        {label}
                      </span>
                    </button>

                    {index < steps.length - 1 && (
                      <span className="mx-3 h-px flex-1 bg-slate-200" />
                    )}
                  </li>
                ))}
              </ol>

              {/* Mobile stepper */}

              {/* Mobile stepper */}
              <div className="sm:hidden">
                <p className="text-xs font-semibold text-[#134a8e]">
                  Step {step + 1} of {steps.length}
                </p>

                <p className="font-bold text-slate-900">{steps[step]}</p>

                <div className="mt-2 flex gap-1">
                  {steps.map((item, index) => (
                    <button
                      key={item}
                      type="button"
                      disabled={index > step}
                      aria-label={`Go to ${item} step`}
                      onClick={() => goTo(index)}
                      className={`h-1 flex-1 rounded-full transition-colors ${index <= step ? "bg-[#134a8e]" : "bg-slate-200"
                        } disabled:cursor-default`}
                    />
                  ))}
                </div>
              </div>

            </div>

            {/* Current step */}
            <section className="rounded-md border border-[#DAE2EC] bg-white p-4 sm:p-6">
              <h2 className="text-lg font-bold text-slate-900 sm:text-xl">
                {headings[step]}
              </h2>

              <p className="mb-5 mt-1 text-sm text-slate-500">
                {descriptions[step]}
              </p>

              {renderStep()}

              {/* Booking error */}
              {bookingError && (
                <p className="mt-4 rounded-md bg-rose-50 p-3 text-sm text-rose-600">
                  {bookingError}
                </p>
              )}

              {/* Desktop actions */}
              <div className="mt-6 hidden items-center justify-between border-t border-slate-100 pt-5 lg:flex">
                <button
                  type="button"
                  onClick={back}
                  disabled={step === 0}
                  className="cursor-pointer h-11 rounded-md border px-4 text-sm font-semibold disabled:invisible"
                >
                  ← Back
                </button>

                <button
                  type="button"
                  onClick={next}
                  disabled={!canContinue || submitting}
                  className="cursor-pointer h-11 min-w-[160px] rounded-md bg-[#134a8e] px-6 text-sm font-semibold text-white disabled:bg-slate-300"
                >
                  {submitting
                    ? "Confirming..."
                    : step === 4
                      ? "Confirm booking"
                      : "Continue"}
                </button>
              </div>
            </section>
          </div>

          {/* Booking summary */}
          <BookingSummary
            business={{
              name: business.business_name,
              gallery: business.images || [],
            }}
            service={selectedService}
            provider={provider}
            date={dateShort}
            slot={slot ? formatTime(slot) : ""}
            total={total}
            money={money}
          />
        </div>
      </div>

      {/* Mobile action bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#DAE2EC] bg-white px-4 pb-3 pt-3 lg:hidden">
        <div className="mx-auto flex max-w-3xl items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="text-xs text-slate-500">Total</p>
            <p className="text-lg font-bold">{money(total)}</p>
          </div>

          {step > 0 && (
            <button
              type="button"
              onClick={back}
              className="cursor-pointer h-11 rounded-md border px-3 text-sm font-semibold"
            >
              Back
            </button>
          )}

          <button
            type="button"
            onClick={next}
            disabled={!canContinue || submitting}
            className="cursor-pointer rounded-md bg-[#134a8e] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#0e376b] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {submitting
              ? "Confirming..."
              : step === 4
                ? "Confirm Booking"
                : "Continue"}
          </button>
        </div>
      </div>

      {/* Booking success receipt popup */}
      <BookingReceipt
        open={receiptOpen}
        onClose={() => setReceiptOpen(false)}
        result={bookingResult}
        money={money}
      />

      {/* Login modal */}
      <LoginModal
        open={isLoginOpen}
        onClose={closeLogin}
        onSuccess={handleLoginSuccess}
      />
    </main>
  );
}