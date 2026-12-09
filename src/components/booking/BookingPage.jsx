
"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import {
    steps,
    fmt12,
    toISO,
    stepTitles,
    money,
} from "@/components/booking/BookingFlow";

import {
    CheckIcon,
    ChevronLeft,
    Photo,
    SummaryRow,
} from "@/components/booking/BookingUI";

import {
    ServiceStep,
    ProviderStep,
    DateTimeStep,
    YourDetailsStep,
    ReviewStep,
    BookingSummary,
} from "@/components";

import useServiceStaff from "@/hook/useServiceStaff";
import useProviderSlots from "@/hook/useProviderSlots";

/* =====================================================
   CONSTANTS
===================================================== */

const STEP = {
    SERVICE: 0,
    PROVIDER: 1,
    DATE_TIME: 2,
    DETAILS: 3,
    REVIEW: 4,
};

const LAST_STEP = STEP.REVIEW;
const BOOKING_DAYS = 14;

const LONG_DATE = {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
};

const SHORT_DATE = {
    weekday: "short",
    day: "numeric",
    month: "short",
};

const EMPTY_FORM = {
    name: "",
    phone: "",
    email: "",
    notes: "",
};

/* =====================================================
   HELPERS
===================================================== */

function buildDays(count = BOOKING_DAYS) {
    const start = new Date();
    start.setHours(0, 0, 0, 0);

    return Array.from({ length: count }, (_, i) => {
        const d = new Date(start);
        d.setDate(start.getDate() + i);
        return d;
    });
}

function formatDate(date, options) {
    return date
        ? date.toLocaleDateString("en-IN", options)
        : null;
}

function getAppointmentDate(date) {
    if (!date) return null;

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

/* =====================================================
   FORM VALIDATION
===================================================== */

function validateForm(form) {
    const errors = {};

    if (form.name.trim().length < 2) {
        errors.name = "Enter your full name";
    }

    if (!/^[6-9]\d{9}$/.test(form.phone.replace(/\s/g, ""))) {
        errors.phone = "Enter a valid 10-digit mobile number";
    }

    const email = form.email.trim();

    if (email && !/^\S+@\S+\.\S+$/.test(email)) {
        errors.email = "Enter a valid email address";
    }

    return errors;
}

/* =====================================================
   TEMPORARY BOOKING API
   Replace with actual POST booking API.
===================================================== */

async function createBooking(payload) {
    console.log("Booking payload:", payload);

    // Replace with your actual booking API.

    await new Promise((resolve) => setTimeout(resolve, 900));

    return {
        bookingId: `BK${Math.floor(
            100000 + Math.random() * 900000
        )}`,
    };
}

/* =====================================================
   BUTTON COMPONENTS
===================================================== */

function BackButton({ onClick, className = "" }) {
    return (
        <button
            type="button"
            onClick={onClick}
            className={`cursor-pointer flex h-11 items-center justify-center gap-1 rounded-md border border-[#d5d5d5] bg-white px-4 text-sm font-semibold text-slate-700 transition hover:border-[#134a8e] hover:text-[#134a8e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#134a8e]/40 ${className}`}
        >
            <ChevronLeft />
            Back
        </button>
    );
}

function ContinueButton({
    onClick,
    disabled,
    label,
    className = "",
}) {
    return (
        <button
            type="button"
            onClick={onClick}
            disabled={disabled}
            className={` cursor-pointer h-11 whitespace-nowrap rounded-md bg-[#134a8e] px-6 text-sm font-semibold text-white transition hover:bg-[#0f3b72] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#134a8e]/40 focus-visible:ring-offset-2 active:scale-95 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:active:scale-100 ${className}`}
        >
            {label}
        </button>
    );
}

/* =====================================================
   STEPPER
===================================================== */

function Stepper({ step, onSelect }) {
    return (
        <div className="rounded-md border border-[#DAE2EC] bg-white p-4 sm:px-6 sm:py-5">

            {/* Desktop */}

            <ol className="hidden items-center sm:flex">
                {steps.map((label, i) => {
                    const isDone = i < step;
                    const isCurrent = i === step;
                    const isLast = i === steps.length - 1;

                    return (
                        <li
                            key={label}
                            className={`flex items-center ${isLast ? "" : "flex-1"
                                }`}
                        >
                            <button
                                type="button"
                                disabled={i > step}
                                onClick={() => onSelect(i)}
                                aria-current={
                                    isCurrent ? "step" : undefined
                                }
                                className="cursor-pointer flex shrink-0 items-center gap-2 disabled:cursor-default"
                            >
                                <span
                                    className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold transition ${isDone
                                            ? "bg-[#134a8e] text-white"
                                            : isCurrent
                                                ? "bg-[#134a8e] text-white ring-4 ring-[#134a8e]/15"
                                                : "bg-slate-100 text-slate-400"
                                        }`}
                                >
                                    {isDone ? <CheckIcon /> : i + 1}
                                </span>

                                <span
                                    className={`cursor-pointer whitespace-nowrap text-sm font-semibold ${i <= step
                                            ? "text-slate-900"
                                            : "text-slate-400"
                                        }`}
                                >
                                    {label}
                                </span>
                            </button>

                            {!isLast && (
                                <span
                                    className={`mx-3 h-px flex-1 ${isDone
                                            ? "bg-[#134a8e]"
                                            : "bg-slate-200"
                                        }`}
                                />
                            )}
                        </li>
                    );
                })}
            </ol>

            {/* Mobile */}

            <div className="sm:hidden">
                <p className="text-xs font-semibold text-[#134a8e]">
                    Step {step + 1} of {steps.length}
                </p>

                <p className="text-base font-bold text-slate-900">
                    {steps[step]}
                </p>

                <div className="mt-2 flex gap-1">
                    {steps.map((label, i) => (
                        <span
                            key={label}
                            className={`h-1 flex-1 rounded-full ${i <= step
                                    ? "bg-[#134a8e]"
                                    : "bg-slate-200"
                                }`}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}

/* =====================================================
   BOOKING CONFIRMATION
===================================================== */

function BookingConfirmation({
    topRef,
    bookingId,
    business,
    service,
    provider,
    dateLong,
    slot,
    total,
    hasEmail,
}) {
    return (
        <main
            ref={topRef}
            className="w-full bg-[#f6f8fc] px-4 py-8 sm:px-6 sm:py-12"
        >
            <div className="mx-auto w-full max-w-xl rounded-md border border-[#DAE2EC] bg-white p-6 text-center sm:p-8">

                <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                    <CheckIcon className="h-8 w-8" />
                </span>

                <h1 className="mt-4 text-2xl font-bold tracking-tight text-slate-900">
                    Booking confirmed
                </h1>

                <p className="mt-1 text-sm text-slate-500">
                    We have sent the details to your mobile number
                    {hasEmail ? " and email" : ""}.
                </p>

                <p className="mx-auto mt-5 w-fit rounded-md border border-dashed border-[#134a8e]/50 bg-[#f3f7fd] px-4 py-1.5 text-sm text-slate-600">
                    Booking ID{" "}
                    <span className="font-bold tracking-wider text-[#134a8e]">
                        {bookingId}
                    </span>
                </p>

                <div className="mt-6 flex items-center gap-3 rounded-md bg-[#f3f7fd] p-3 text-left">
                    <Photo
                        src={service.image}
                        alt={service.name}
                        className="h-14 w-14 shrink-0 rounded-md"
                    />

                    <div className="min-w-0">
                        <p className="truncate font-bold text-slate-900">
                            {service.name}
                        </p>

                        <p className="truncate text-[13px] text-slate-500">
                            {business.name}
                        </p>
                    </div>
                </div>

                <div className="mt-3 divide-y divide-slate-100 rounded-md border border-[#DAE2EC] px-4 text-left">
                    <SummaryRow
                        label="Business"
                        value={business.name}
                    />

                    <SummaryRow
                        label="Service"
                        value={service.name}
                    />

                    <SummaryRow
                        label="Provider"
                        value={provider.name}
                    />

                    <SummaryRow
                        label="Date"
                        value={dateLong}
                    />

                    <SummaryRow
                        label="Time"
                        value={fmt12(slot)}
                    />

                    <SummaryRow
                        label="Pay at venue"
                        value={money(total)}
                    />
                </div>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
                    <Link
                        href="/bookings"
                        className="flex h-11 items-center justify-center rounded-md bg-[#134a8e] px-6 text-sm font-semibold text-white transition hover:bg-[#0f3b72]"
                    >
                        View my bookings
                    </Link>

                    <Link
                        href="/"
                        className="flex h-11 items-center justify-center rounded-md border border-[#134a8e] px-6 text-sm font-semibold text-[#134a8e] transition hover:bg-[#e8eef9]"
                    >
                        Back to home
                    </Link>
                </div>
            </div>
        </main>
    );
}

/* =====================================================
   MAIN BOOKING PAGE
===================================================== */

export default function BookingPage({
    branchId,
    initialData,
}) {
    /* -----------------------------------------------
       REFS
    ------------------------------------------------ */

    const topRef = useRef(null);
    const headingRef = useRef(null);
    const isMounted = useRef(true);
    const isFirstRender = useRef(true);

    /* -----------------------------------------------
       STATE
    ------------------------------------------------ */

    const [step, setStep] = useState(STEP.SERVICE);

    const [serviceId, setServiceId] = useState(null);
    const [providerId, setProviderId] = useState(null);

    const [days, setDays] = useState([]);

    const [date, setDate] = useState(null);
    const [slot, setSlot] = useState(null);

    const [form, setForm] = useState(EMPTY_FORM);
    const [errors, setErrors] = useState({});

    const [submitting, setSubmitting] = useState(false);
    const [submitError, setSubmitError] = useState("");
    const [bookingId, setBookingId] = useState(null);

    /* -----------------------------------------------
       SSR DATA
    ------------------------------------------------ */

    const businessData = initialData || {};

    const business = {
        ...businessData,
        name:
            businessData.name ||
            businessData.business?.name ||
            "Business",
    };

    const services = Array.isArray(businessData.services)
        ? businessData.services
        : [];

    /* -----------------------------------------------
       SERVICE DATA MAPPING
    ------------------------------------------------ */

    const selectedService = services.find(
        (s) => s.service_id === serviceId
    );

    // Map API fields to the existing UI field names.

    const service = selectedService
        ? {
            ...selectedService,
            id: selectedService.service_id,
            name: selectedService.service_name,
            image: selectedService.image_url,
            desc: selectedService.description,
            duration: selectedService.duration_minutes,
            price: Number(selectedService.price),
        }
        : null;

    /* -----------------------------------------------
       API HOOK 1: SERVICE STAFF
    ------------------------------------------------ */

    const {
        staff,
        loading: staffLoading,
        error: staffError,
    } = useServiceStaff(
        branchId,
        serviceId,
        step >= STEP.PROVIDER && step <= STEP.REVIEW
    );

    /* -----------------------------------------------
       PROVIDER DATA MAPPING
    ------------------------------------------------ */

    const selectedStaff = staff.find(
        (p) => p.staff_profile_id === providerId
    );

    const provider = selectedStaff
        ? {
            ...selectedStaff,
            id: selectedStaff.staff_profile_id,
            name: selectedStaff.staff_name,
            role: selectedStaff.specialization,
            exp: `${selectedStaff.experience_years} years experience`,
        }
        : null;

    /* -----------------------------------------------
       API HOOK 2: AVAILABLE SLOTS
    ------------------------------------------------ */

    const appointmentDate = getAppointmentDate(date);

    const {
        slots,
        loading: slotsLoading,
        error: slotsError,
    } = useProviderSlots(
        branchId,
        providerId,
        serviceId,
        appointmentDate,
        step === STEP.DATE_TIME
    );

    /* -----------------------------------------------
       DERIVED VALUES
    ------------------------------------------------ */

    const total = service ? service.price : 0;

    const dateLong = formatDate(date, LONG_DATE);
    const dateShort = formatDate(date, SHORT_DATE);

    const canContinue =
        step === STEP.SERVICE
            ? Boolean(service)
            : step === STEP.PROVIDER
                ? Boolean(provider)
                : step === STEP.DATE_TIME
                    ? Boolean(date && slot)
                    : true;

    const isLastStep = step === LAST_STEP;

    const continueDisabled =
        !canContinue || submitting;

    const continueLabel = isLastStep
        ? submitting
            ? "Confirming..."
            : "Confirm booking"
        : "Continue";

    /* -----------------------------------------------
       INITIAL DAYS
    ------------------------------------------------ */

    useEffect(() => {
        setDays(buildDays());
    }, []);

    /* -----------------------------------------------
       MOUNT CHECK
    ------------------------------------------------ */

    useEffect(() => {
        isMounted.current = true;

        return () => {
            isMounted.current = false;
        };
    }, []);

    /* -----------------------------------------------
       FOCUS HEADING WHEN STEP CHANGES
    ------------------------------------------------ */

    useEffect(() => {
        if (isFirstRender.current) {
            isFirstRender.current = false;
            return;
        }

        headingRef.current?.focus({
            preventScroll: true,
        });
    }, [step]);

    /* -----------------------------------------------
       SCROLL TO CONFIRMATION
    ------------------------------------------------ */

    useEffect(() => {
        if (bookingId) {
            scrollTop();
        }
    }, [bookingId]);

    /* =====================================================
       ACTIONS
    ===================================================== */

    function scrollTop() {
        topRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "start",
        });
    }

    const goTo = (index) => {
        setStep(index);
        scrollTop();
    };

    const back = () => {
        if (step > STEP.SERVICE) {
            goTo(step - 1);
        }
    };

    /* -----------------------------------------------
       SERVICE SELECTION
    ------------------------------------------------ */

    const handleServiceSelect = (id) => {
        setServiceId(id);

        // Reset dependent selections.

        setProviderId(null);
        setDate(null);
        setSlot(null);

        setErrors({});
        setSubmitError("");
    };

    /* -----------------------------------------------
       PROVIDER SELECTION
    ------------------------------------------------ */

    const handleProviderSelect = (id) => {
        setProviderId(id);

        // Provider change requires fresh availability.

        setSlot(null);
        setSubmitError("");
    };

    /* -----------------------------------------------
       DATE SELECTION
    ------------------------------------------------ */

    const handleDateSelect = (selectedDate) => {
        setDate(selectedDate);

        // Date change requires fresh slots.

        setSlot(null);
    };

    /* -----------------------------------------------
       FORM UPDATE
    ------------------------------------------------ */

    const update = (key) => (e) => {
        const { value } = e.target;

        setForm((f) => ({
            ...f,
            [key]: value,
        }));

        if (errors[key]) {
            setErrors((prev) => ({
                ...prev,
                [key]: undefined,
            }));
        }
    };

    /* -----------------------------------------------
       BOOKING CONFIRMATION
    ------------------------------------------------ */

    const confirmBooking = async () => {
        if (!service || !provider || !date || !slot) {
            return;
        }

        setSubmitting(true);
        setSubmitError("");

        try {
            const payload = {
                branch_id: branchId,
                service_id: serviceId,
                provider_id: providerId,
                appointment_date: appointmentDate,
                start_time: slot,

                customer: {
                    name: form.name.trim(),
                    phone: form.phone.replace(/\s/g, ""),
                    email: form.email.trim(),
                    notes: form.notes.trim(),
                },
            };

            const result = await createBooking(payload);

            if (isMounted.current) {
                setBookingId(result.bookingId);
            }
        } catch (error) {
            console.error("Booking confirmation error:", error);

            if (isMounted.current) {
                setSubmitError(
                    "We could not confirm your booking. Check your connection and try again."
                );
            }
        } finally {
            if (isMounted.current) {
                setSubmitting(false);
            }
        }
    };

    /* -----------------------------------------------
       NEXT BUTTON
    ------------------------------------------------ */

    const next = () => {
        if (continueDisabled) return;

        // Validate customer details.

        if (step === STEP.DETAILS) {
            const found = validateForm(form);

            setErrors(found);

            if (Object.keys(found).length > 0) {
                return;
            }
        }

        // Confirm booking.

        if (isLastStep) {
            confirmBooking();
            return;
        }

        goTo(step + 1);
    };

    /* =====================================================
       CONFIRMATION SCREEN
    ===================================================== */

    if (bookingId) {
        return (
            <BookingConfirmation
                topRef={topRef}
                bookingId={bookingId}
                business={business}
                service={service}
                provider={provider}
                dateLong={dateLong}
                slot={slot}
                total={total}
                hasEmail={Boolean(form.email.trim())}
            />
        );
    }

    /* =====================================================
       STEP CONTENT
    ===================================================== */

    const renderStep = () => {
        switch (step) {

            /* -----------------------------------------------
               STEP 1: SERVICE
            ----------------------------------------------- */

            case STEP.SERVICE:
                return (
                    <ServiceStep
                        services={services}
                        serviceId={serviceId}
                        setServiceId={handleServiceSelect}
                    />
                );

            /* -----------------------------------------------
               STEP 2: PROVIDER
            ----------------------------------------------- */

            case STEP.PROVIDER:
                return (
                    <ProviderStep
                        staff={staff}
                        loading={staffLoading}
                        error={staffError}
                        providerId={providerId}
                        setProviderId={handleProviderSelect}
                        setSlot={setSlot}
                    />
                );

            /* -----------------------------------------------
               STEP 3: DATE AND TIME
            ----------------------------------------------- */

            case STEP.DATE_TIME:
                return (
                    <DateTimeStep
                        days={days}
                        date={date}
                        setDate={handleDateSelect}
                        slot={slot}
                        setSlot={setSlot}
                        slots={slots}
                        loading={slotsLoading}
                        error={slotsError}
                    />
                );

            /* -----------------------------------------------
               STEP 4: CUSTOMER DETAILS
            ----------------------------------------------- */

            case STEP.DETAILS:
                return (
                    <YourDetailsStep
                        form={form}
                        update={update}
                        errors={errors}
                        setForm={setForm}
                        setErrors={setErrors}
                    />
                );

            /* -----------------------------------------------
               STEP 5: REVIEW
            ----------------------------------------------- */

            case STEP.REVIEW:
                return (
                    <ReviewStep
                        service={service}
                        provider={provider}
                        dateLong={dateLong}
                        slot={slot}
                        fmt12={fmt12}
                        form={form}
                        goTo={goTo}
                    />
                );

            default:
                return null;
        }
    };

    /* =====================================================
       MAIN RENDER
    ===================================================== */

    return (
        <main
            ref={topRef}
            className="w-full scroll-mt-4 bg-[#f6f8fc] pb-28 lg:pb-12"
        >
            <div className="mx-auto w-full max-w-[1628px] px-4 pt-5 sm:px-6 sm:pt-8 lg:px-20">

                {/* PAGE HEADING */}

                <Link
                    href="/"
                    className="inline-flex items-center gap-1 text-sm font-medium text-slate-500 hover:text-[#134a8e]"
                >
                    <ChevronLeft />
                    Back to home
                </Link>

                <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                    Book your appointment
                </h1>

                <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_360px] lg:items-start lg:gap-6">

                    {/* LEFT COLUMN */}

                    <div className="min-w-0 space-y-4">

                        {/* STEPPER */}

                        <Stepper
                            step={step}
                            onSelect={goTo}
                        />

                        {/* STEP CONTENT */}

                        <section className="rounded-md border border-[#DAE2EC] bg-white p-4 sm:p-6">

                            <h2
                                ref={headingRef}
                                tabIndex={-1}
                                className="text-lg font-bold tracking-tight text-slate-900 focus:outline-none sm:text-xl"
                            >
                                {stepTitles[step][0]}
                            </h2>

                            <p className="mb-5 mt-0.5 text-sm text-slate-500">
                                {stepTitles[step][1]}
                            </p>

                            {renderStep()}

                            {/* API / BOOKING ERROR */}

                            {submitError && (
                                <p
                                    role="alert"
                                    className="mt-4 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700"
                                >
                                    {submitError}
                                </p>
                            )}

                            {/* DESKTOP ACTION BUTTONS */}

                            <div className="mt-6 hidden items-center justify-between gap-3 border-t border-slate-100 pt-5 lg:flex">

                                <div>
                                    {step > STEP.SERVICE && (
                                        <BackButton onClick={back} />
                                    )}
                                </div>

                                <ContinueButton
                                    onClick={next}
                                    disabled={continueDisabled}
                                    label={continueLabel}
                                    className="min-w-[160px]"
                                />

                            </div>
                        </section>
                    </div>

                    {/* RIGHT COLUMN: BOOKING SUMMARY */}

                    <BookingSummary
                        business={business}
                        service={service}
                        provider={provider}
                        dateShort={dateShort}
                        slot={slot}
                    />
                </div>
            </div>

            {/* MOBILE AND TABLET ACTION BAR */}

            <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#DAE2EC] bg-white px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 shadow-[0_-6px_16px_-10px_rgba(19,74,142,0.35)] lg:hidden">

                <div className="mx-auto flex max-w-3xl items-center gap-3">

                    <div className="min-w-0 flex-1 leading-tight">
                        <p className="text-[11px] text-slate-500">
                            Total
                        </p>

                        <p className="truncate text-lg font-bold text-slate-900">
                            {money(total)}
                        </p>
                    </div>

                    {step > STEP.SERVICE && (
                        <BackButton
                            onClick={back}
                            className="px-3"
                        />
                    )}

                    <ContinueButton
                        onClick={next}
                        disabled={continueDisabled}
                        label={continueLabel}
                    />

                </div>
            </div>
        </main>
    );
}
