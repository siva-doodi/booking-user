"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";

// Components needed immediately on the booking page.
import BookingSummary from "../booking/BookingSummary";
import { Photo, StarIcon, CheckIcon, ChevronLeft } from "../booking/BookingUI";
import useBookingPage from "@/hook/useBookingPage";
import { getCustomerProfile } from "@/services/businessDetails";
// Booking steps are split into separate JavaScript chunks.
// Only the currently rendered step is loaded.
const Service = dynamic(() => import("../booking/Service"));
const Provider = dynamic(() => import("../booking/Provider"));
const DateTime = dynamic(() => import("../booking/DateTime"));
const OurDetails = dynamic(() => import("../booking/OurDetails"));
const Review = dynamic(() => import("../booking/Review"));

// Gallery components are used in the initial page layout.
const BookingMobileGallery = dynamic(
  () => import("../booking/BookingMobileGallery")
);
const BookingGallerySide = dynamic(
  () => import("../booking/BookingGallerySide")
);

// These are loaded only when their corresponding UI is opened.
const Lightbox = dynamic(() => import("../booking/Lightbox"));
const LoginModal = dynamic(() => import("../common/LoginModal"));
const BookingReceipt = dynamic(() => import("../booking/BookingReceipt"));

const steps = ["Service", "Provider", "Date & time", "Your details", "Review"];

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

export default function BookingPageDetails({ branchId, initialData, onConfirmBooking }) {
  const booking = useBookingPage({ branchId, initialData, onConfirmBooking });
  // Automatically fill logged-in customer's profile details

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
  useEffect(() => {
    let isMounted = true;

    const fetchCustomerProfile = async () => {
      try {
        const token = localStorage.getItem("access_token");

        if (!token) {
          console.log("Customer is not logged in");
          return;
        }

        const profile = await getCustomerProfile(token);

        if (!isMounted || !profile) return;

        let phone = String(profile.phone || "").replace(/\D/g, "");

        if (phone.length === 12 && phone.startsWith("91")) {
          phone = phone.slice(2);
        }

        if (phone.length === 11 && phone.startsWith("0")) {
          phone = phone.slice(1);
        }

        updateForm("name", profile.name || "");
        updateForm("email", profile.email || "");
        updateForm("phone", phone);

      } catch (error) {
        console.error(
          "Customer profile error:",
          error.response?.data || error.message
        );
      }
    };

    fetchCustomerProfile();

    return () => {
      isMounted = false;
    };
  }, [updateForm]);
  /* ---------------- Receipt popup ---------------- */
  const [receiptOpen, setReceiptOpen] = useState(false);

  useEffect(() => {
    setReceiptOpen(!!bookingResult);
  }, [bookingResult]);

  /* ---------------- Gallery / lightbox ---------------- */
  const [lightbox, setLightbox] = useState(null);

  // Accept either ["url", ...] or [{ url } / { image_url }, ...]
  const images = useMemo(
    () =>
      (business.images || [])
        .map((img) => (typeof img === "string" ? img : img?.url || img?.image_url))
        .filter(Boolean),
    [business.images]
  );

  const businessName = business.business_name || "Business";
  const rating = business.rating ?? business.average_rating;
  const reviews = business.reviews_count ?? business.total_reviews ?? business.review_count;
  const area = business.area || business.address || business.city;

  /* ---------------- Sticky banner ---------------- */
  const heroRef = useRef(null);
  const [showStickyBanner, setShowStickyBanner] = useState(false);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => setShowStickyBanner(!entry.isIntersecting),
      { threshold: 0, rootMargin: "-72px 0px 0px 0px" }
    );

    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  /* ---------------- Summary remove handlers ---------------- */
  const removeService = () => {
    selectService(null);
    if (step > 0) goTo(0);
  };
  const removeProvider = () => {
    selectProvider(null);
    if (step > 1) goTo(1);
  };
  const removeDate = () => {
    selectDate(null);
    if (step > 2) goTo(2);
  };
  const removeSlot = () => {
    setSlot(null);
    if (step > 2) goTo(2);
  };

  /* ---------------- Steps ---------------- */
  const renderStep = () => {
    switch (step) {
      case 0:
        return <Service services={services} selected={service} onSelect={selectService} />;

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
        return <OurDetails form={form} errors={errors} onChange={updateForm} />;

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

  const continueLabel = submitting
    ? "Confirming..."
    : step === 4
      ? "Confirm booking"
      : "Continue";

  const continueDisabled = !canContinue || submitting;

  const continueBtn = (extra = "") => (
    <button
      type="button"
      onClick={next}
      disabled={continueDisabled}
      className={`h-11 cursor-pointer whitespace-nowrap rounded-md bg-[#134a8e] px-6 text-sm font-semibold text-white transition hover:bg-[#0f3b72] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#134a8e]/40 focus-visible:ring-offset-2 active:scale-95 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:active:scale-100 ${extra}`}
    >
      {continueLabel}
    </button>
  );

  const backBtn = (extra = "") =>
    step > 0 && (
      <button
        type="button"
        onClick={back}
        className={`flex h-11 cursor-pointer items-center justify-center gap-1 rounded-md border border-[#d5d5d5] bg-white px-4 text-sm font-semibold text-slate-700 transition hover:border-[#134a8e] hover:text-[#134a8e] ${extra}`}
      >
        <ChevronLeft /> Back
      </button>
    );

  return (
    <main className="w-full bg-[#f6f8fc] pb-28 lg:pb-12">
      {/* ---------- Hero banner ---------- */}

      <section
        ref={heroRef}
        className="relative isolate overflow-hidden bg-gradient-to-b from-[#fce7f3] via-[#f3e8ff] to-[#f6f8fc] lg:min-h-[285px] lg:pb-16"
      >
        {/* Desktop cover image */}
        {images.length > 0 && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 hidden w-[58%] overflow-hidden lg:block"
          >
            <img
              src={images[1] || images[0]}
              alt=""
              loading="eager"
              className="absolute inset-0 h-full w-full object-cover object-top"
              style={{
                objectPosition: "center 20%",
              }}
            />

            {/* Smooth fade towards the text */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#f5eafa] via-[#f5eafa]/70 via-25% to-transparent" />

            {/* Bottom fade */}
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#f6f8fc] to-transparent" />
          </div>
        )}

        {/* Header content */}
        <div className="relative z-10 mx-auto w-full max-w-[1628px] px-4 pt-5 sm:px-6 sm:pt-8 lg:px-10 lg:pt-8 2xl:px-20">

          {/* Back link */}
          <Link
            href="/"
            className="inline-flex items-center gap-1 text-sm font-medium text-[#134a8e] transition hover:underline"
          >
            <ChevronLeft />
            Back to home
          </Link>

          {/* Mobile / tablet gallery */}
          <div className="lg:hidden">
            <BookingMobileGallery
              images={images}
              name={businessName}
              onOpen={setLightbox}
              viewerOpen={lightbox !== null}
            />
          </div>

          {/* Page heading */}
          <div className="mt-4 max-w-[650px] pb-7 lg:mt-8 lg:pb-8">

            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl lg:text-[44px] lg:leading-[1.15]">
              Book your appointment
            </h1>

            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base lg:mt-3 lg:text-xl">
              You’re booking{" "}
              <span className="font-semibold text-slate-900">
                {selectedService ? selectedService.name : "a service"}
              </span>{" "}
              at {businessName}
            </p>

            {/* Rating and location */}
            {(rating || area) && (
              <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2">

                {rating ? (
                  <p className="flex items-center gap-1.5 rounded-md bg-emerald-600 px-2.5 py-1 text-sm font-bold text-white">
                    <StarIcon className="h-3.5 w-3.5 text-white" />

                    {rating}

                    {reviews ? (
                      <span className="text-xs font-medium text-white/85">
                        ({Number(reviews).toLocaleString("en-IN")} reviews)
                      </span>
                    ) : null}
                  </p>
                ) : null}

                {area && (
                  <p className="text-xs text-slate-500 sm:text-sm">
                    {area}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      </section>


      {/* ---------- Sticky compact banner ---------- */}
      <div
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${showStickyBanner
          ? "translate-y-0 opacity-100"
          : "pointer-events-none -translate-y-full opacity-0"
          }`}
        aria-hidden={!showStickyBanner}
      >
        <div className="border-b border-[#DAE2EC] bg-white/95 shadow-[0_8px_24px_-18px_rgba(15,35,75,0.35)] backdrop-blur-xl">
          <div className="mx-auto flex max-w-[1628px] items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-10 2xl:px-20">
            <div className="flex min-w-0 items-center gap-3">
              {images[0] && (
                <Photo
                  src={images[0]}
                  alt={businessName}
                  className="h-10 w-12 shrink-0 rounded-md"
                />
              )}
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-slate-900">{businessName}</p>
                <p className="truncate text-xs text-slate-500">
                  {selectedService ? selectedService.name : "Book your appointment"}
                  {area ? ` · ${area}` : ""}
                </p>
              </div>
            </div>

            <div className="hidden shrink-0 items-center gap-4 sm:flex">
              <span className="text-xs font-semibold text-slate-500">
                Step {step + 1} of {steps.length}
              </span>
              <span className="h-1.5 w-24 overflow-hidden rounded-full bg-slate-100">
                <span
                  className="block h-full rounded-full bg-[#134a8e] transition-all duration-300"
                  style={{ width: `${((step + 1) / steps.length) * 100}%` }}
                />
              </span>
              <span className="text-sm font-bold text-[#134a8e]">{money(total)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* ---------- Cards ---------- */}
      <div className="relative mx-auto mt-5 w-full max-w-[1628px] px-4 sm:px-6 lg:-mt-16 lg:px-10 2xl:px-20">
        <div className="grid gap-4 lg:grid-cols-[1fr_320px] lg:items-start lg:gap-4 xl:grid-cols-[260px_minmax(0,1fr)_300px] xl:gap-4">
          {/* Photos + selected service (xl+) */}
          <BookingGallerySide
            images={images}
            name={businessName}
            onOpen={setLightbox}
          />

          {/* Stepper + step card (become grid items on xl) */}
          <div className="flex min-w-0 flex-col gap-4 xl:contents">
            {/* Stepper */}
            <div className="rounded-xl border border-[#DAE2EC] bg-white p-4 shadow-[0_8px_24px_-20px_rgba(15,35,75,0.25)] sm:px-6 sm:py-5 xl:col-span-2 xl:col-start-2 xl:row-start-1">
              <ol className="hidden items-center sm:flex">
                {steps.map((label, i) => (
                  <li
                    key={label}
                    className={`flex items-center ${i < steps.length - 1 ? "flex-1" : ""}`}
                  >
                    <button
                      type="button"
                      disabled={i > step}
                      onClick={() => goTo(i)}
                      aria-current={i === step ? "step" : undefined}
                      className="flex shrink-0 cursor-pointer items-center gap-2 disabled:cursor-default"
                    >
                      <span
                        className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold transition ${i < step
                          ? "bg-[#134a8e] text-white"
                          : i === step
                            ? "bg-[#134a8e] text-white ring-4 ring-[#134a8e]/15"
                            : "bg-slate-100 text-slate-400"
                          }`}
                      >
                        {i < step ? <CheckIcon /> : i + 1}
                      </span>
                      <span
                        className={`whitespace-nowrap text-sm font-semibold ${i <= step ? "text-slate-900" : "text-slate-400"
                          }`}
                      >
                        {label}
                      </span>
                    </button>

                    {i < steps.length - 1 && (
                      <span className={`mx-3 h-px flex-1 ${i < step ? "bg-[#134a8e]" : "bg-slate-200"}`} />
                    )}
                  </li>
                ))}
              </ol>

              {/* Mobile stepper */}
              <div className="sm:hidden">
                <p className="text-xs font-semibold text-[#134a8e]">
                  Step {step + 1} of {steps.length}
                </p>
                <p className="text-base font-bold text-slate-900">{steps[step]}</p>

                <div className="mt-2 flex gap-1">
                  {steps.map((item, i) => (
                    <button
                      key={item}
                      type="button"
                      disabled={i > step}
                      aria-label={`Go to ${item} step`}
                      onClick={() => goTo(i)}
                      className={`h-1 flex-1 rounded-full transition-colors disabled:cursor-default ${i <= step ? "bg-[#134a8e]" : "bg-slate-200"
                        }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Step card */}
            <section className="rounded-xl border border-[#DAE2EC] bg-white p-4 shadow-[0_10px_30px_-24px_rgba(15,35,75,0.28)] sm:p-6 xl:col-start-2 xl:row-start-2">
              <h2 className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
                {headings[step]}
              </h2>
              <p className="mb-5 mt-0.5 text-sm text-slate-500">{descriptions[step]}</p>

              {renderStep()}

              {bookingError && (
                <p className="mt-4 rounded-md bg-rose-50 p-3 text-sm text-rose-600">
                  {bookingError}
                </p>
              )}

              {/* Desktop actions */}
              <div className="mt-6 hidden items-center justify-between gap-3 border-t border-slate-100 pt-5 lg:flex">
                <div>{backBtn()}</div>
                {continueBtn("min-w-[160px]")}
              </div>
            </section>
          </div>

          {/* Booking summary (lg+) */}
          <BookingSummary
            business={{ name: businessName, gallery: images }}
            service={selectedService}
            provider={provider}
            date={dateShort}
            slot={slot ? formatTime(slot) : ""}
            total={total}
            money={money}
            step={step}
            totalSteps={steps.length}
            onRemoveService={removeService}
            onRemoveProvider={removeProvider}
            onRemoveDate={removeDate}
            onRemoveSlot={removeSlot}
          />
        </div>
      </div>

      {/* ---------- Mobile / tablet action bar ---------- */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#DAE2EC] bg-white px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 shadow-[0_-6px_16px_-10px_rgba(19,74,142,0.35)] lg:hidden">
        <div className="mx-auto flex max-w-3xl items-center gap-3">
          <div className="min-w-0 flex-1 leading-tight">
            <p className="text-[11px] text-slate-500">Total</p>
            <p className="truncate text-lg font-bold text-slate-900">{money(total)}</p>
          </div>
          {backBtn("px-3")}
          {continueBtn()}
        </div>
      </div>

      {/* Fullscreen photo viewer */}
      {lightbox !== null && images.length > 0 && (
        <Lightbox
          images={images}
          index={lightbox}
          onChange={setLightbox}
          onClose={() => setLightbox(null)}
          name={businessName}
        />
      )}

      {/* Booking success receipt popup */}
      {receiptOpen && (
        <BookingReceipt
          open={receiptOpen}
          onClose={() => setReceiptOpen(false)}
          result={bookingResult}
          money={money}
        />
      )}

      {/* Login modal */}
      {isLoginOpen && (
        <LoginModal
          open={isLoginOpen}
          onClose={closeLogin}
          onSuccess={handleLoginSuccess}
        />
      )}
    </main>
  );
}