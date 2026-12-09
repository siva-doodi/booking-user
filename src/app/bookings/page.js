"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import LoginModal from "@/components/common/LoginModal";
import useCustomerBookings from "@/hook/useCustomerBookings";

/* ---------------------------------- Data ---------------------------------- */

const tabs = [
  { key: "upcoming", label: "Upcoming" },
  { key: "completed", label: "Completed" },
  { key: "cancelled", label: "Cancelled" },
];

const statusStyle = {
  upcoming: {
    label: "Confirmed",
    chip: "bg-[#e8eef9] text-[#134a8e]",
    tile: "bg-[#e8eef9] text-[#134a8e]",
    dot: "bg-[#134a8e]",
  },
  completed: {
    label: "Completed",
    chip: "bg-emerald-50 text-emerald-700",
    tile: "bg-slate-100 text-slate-600",
    dot: "bg-emerald-500",
  },
  cancelled: {
    label: "Cancelled",
    chip: "bg-rose-50 text-rose-600",
    tile: "bg-rose-50 text-rose-500",
    dot: "bg-rose-500",
  },
};

/* --------------------------------- Helpers -------------------------------- */

const money = (amount, currency = "INR") => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: currency || "INR",
    maximumFractionDigits: 0,
  }).format(Number(amount || 0));
};

const parseDate = (date) => {
  if (!date) return new Date();

  return new Date(`${date}T00:00:00`);
};

const formatDate = (date, options) => {
  return parseDate(date).toLocaleDateString("en-IN", options);
};

const formatTime = (time) => {
  if (!time) return "";

  // API already returns values such as "12:00 PM".
  if (/AM|PM/i.test(time)) return time;

  const [hours, minutes] = time.split(":").map(Number);

  if (Number.isNaN(hours) || Number.isNaN(minutes)) {
    return time;
  }

  const period = hours >= 12 ? "PM" : "AM";
  const formattedHours = hours % 12 || 12;

  return `${formattedHours}:${String(minutes).padStart(2, "0")} ${period}`;
};

/*
  Convert API booking response into the format used by the booking card.
*/
const normalizeBooking = (booking, selectedTab) => ({
  id: booking.appointment_number || booking.appointment_id,
  appointmentId: booking.appointment_id,

  business:
    booking.business?.business_name || "Business",

  service:
    booking.service?.service_name || "Service",

  serviceImage:
    booking.service?.service_image || "",

  provider:
    booking.staff?.staff_name || "Not assigned",

  providerImage:
    booking.staff?.staff_image || "",

  date: booking.appointment_date,

  startTime: booking.start_time || "",
  endTime: booking.end_time || "",

  price: booking.price || 0,
  currency: booking.currency || "INR",

  area: [
    booking.branch?.address,
    booking.branch?.city,
    booking.branch?.state,
  ]
    .filter(Boolean)
    .join(", "),

  status: selectedTab,

  paymentStatus: booking.payment?.payment_status || "unpaid",
  paymentMode: booking.payment?.payment_mode || "",

  canCancel: Boolean(booking.can_cancel),
  canReschedule: Boolean(booking.can_reschedule),
});

/* ---------------------------------- Icons --------------------------------- */

function Svg({ children, className = "h-4 w-4", strokeWidth = 1.8 }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

const ClockIcon = () => (
  <Svg>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </Svg>
);

const PinIcon = () => (
  <Svg>
    <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </Svg>
);

const UserIcon = () => (
  <Svg>
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21a8 8 0 0 1 16 0" />
  </Svg>
);

const CalendarIcon = ({ className = "h-10 w-10" }) => (
  <Svg className={className} strokeWidth={1.5}>
    <rect x="3" y="5" width="18" height="16" rx="2" />
    <path d="M3 10h18M8 3v4M16 3v4" />
  </Svg>
);

/* ------------------------------- Booking card ------------------------------ */

const outlineBtn =
  "flex h-9 flex-1 items-center justify-center rounded-md border px-4 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#134a8e]/40 sm:flex-none";

function BookingCard({ booking }) {
  const b = booking;
  const s = statusStyle[b.status] || statusStyle.upcoming;

  return (
    <article className="flex flex-col rounded-md border border-[#DAE2EC] bg-white transition hover:shadow-[0_12px_28px_-16px_rgba(19,74,142,0.35)]">

      {/* Top bar */}
      <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-4 py-2.5">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${s.chip}`}
        >
          <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} />
          {s.label}
        </span>

        <span className="text-xs text-slate-500">
          ID{" "}
          <span className="font-semibold tracking-wide text-slate-700">
            {b.id}
          </span>
        </span>
      </div>

      {/* Body */}
      <div className="flex gap-4 p-4">
        <div
          className={`flex h-[72px] w-16 shrink-0 flex-col items-center justify-center rounded-md ${s.tile}`}
        >
          <span className="text-[11px] font-semibold uppercase tracking-wide opacity-80">
            {formatDate(b.date, { weekday: "short" })}
          </span>

          <span className="text-2xl font-bold leading-none">
            {parseDate(b.date).getDate()}
          </span>

          <span className="mt-0.5 text-[11px] font-medium opacity-80">
            {formatDate(b.date, { month: "short" })}
          </span>
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="truncate text-base font-bold text-slate-900">
            {b.business}
          </h3>

          <p className="mt-0.5 line-clamp-1 text-sm text-slate-600">
            {b.service}
          </p>

          <ul className="mt-2 space-y-1 text-[13px] text-slate-500">
            <li className="flex items-center gap-1.5">
              <ClockIcon />

              <span>
                {formatDate(b.date, {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
                , {formatTime(b.startTime)}
                {b.endTime ? ` - ${formatTime(b.endTime)}` : ""}
              </span>
            </li>

            <li className="flex items-center gap-1.5">
              <UserIcon />
              <span className="truncate">{b.provider}</span>
            </li>

            <li className="flex items-center gap-1.5">
              <PinIcon />
              <span className="truncate">
                {b.area || "Location not available"}
              </span>
            </li>
          </ul>

          <p className="mt-2.5 text-sm text-slate-500">
            {b.status === "upcoming" ? "Pay at venue " : "Amount "}
            <span className="font-bold text-slate-900">
              {money(b.price, b.currency)}
            </span>
          </p>

          <p className="mt-1 text-xs text-slate-500">
            Payment:{" "}
            <span className="font-medium capitalize text-slate-700">
              {String(b.paymentStatus).replaceAll("_", " ")}
            </span>
          </p>
        </div>
      </div>

      {/* Actions */}
      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 px-4 py-3">

        {b.status === "upcoming" && (
          <div className="flex w-full gap-2 sm:w-auto">

            {b.canReschedule && (
              <Link
                href={`/booking?reschedule=${b.appointmentId}`}
                className={`${outlineBtn} border-[#134a8e] text-[#134a8e] hover:bg-[#e8eef9]`}
              >
                Reschedule
              </Link>
            )}

            {b.canCancel && (
              <span className="flex h-9 items-center rounded-md border border-slate-200 px-4 text-xs text-slate-500">
                Cancellation available
              </span>
            )}

          </div>
        )}

        {b.status === "completed" && (
          <Link
            href="/booking"
            className="flex h-9 w-full items-center justify-center rounded-md bg-[#134a8e] px-5 text-sm font-semibold text-white transition hover:bg-[#0f3b72] sm:w-auto"
          >
            Book again
          </Link>
        )}

        {b.status === "cancelled" && (
          <>
            <p className="text-[13px] text-slate-500">
              This booking was cancelled.
            </p>

            <Link
              href="/booking"
              className="flex h-9 w-full items-center justify-center rounded-md bg-[#134a8e] px-5 text-sm font-semibold text-white transition hover:bg-[#0f3b72] sm:w-auto"
            >
              Book again
            </Link>
          </>
        )}
      </div>
    </article>
  );
}

/* --------------------------- Login required screen ------------------------- */

function LoginRequired({ onLogin, onHome }) {
  return (
    <main className="flex min-h-[65vh] items-center justify-center bg-[#f6f8fc] px-4 py-12">
      <div className="w-full max-w-md rounded-xl border border-[#DAE2EC] bg-white px-6 py-10 text-center shadow-sm sm:px-10">

        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#e8eef9] text-[#134a8e]">
          <CalendarIcon className="h-8 w-8" />
        </div>

        <h1 className="mt-5 text-2xl font-bold tracking-tight text-slate-900">
          Your bookings, all in one place
        </h1>

        <p className="mt-3 text-sm leading-6 text-slate-500">
          Login to view your appointments, manage your bookings and
          check your booking history.
        </p>

        <button
          type="button"
          onClick={onLogin}
          className="cursor-pointer mt-7 flex h-12 w-full items-center justify-center rounded-md bg-[#134a8e] px-6 text-sm font-semibold text-white transition hover:bg-[#0f3b72] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#134a8e]/40 focus-visible:ring-offset-2"
        >
          Login / Sign up
        </button>

        <button
          type="button"
          onClick={onHome}
          className="cursor-pointer mt-4 text-sm font-semibold text-slate-500 transition hover:text-[#134a8e]"
        >
          Explore services
        </button>
      </div>
    </main>
  );
}

/* ---------------------------------- Page ---------------------------------- */

export default function BookingsPage() {
  const router = useRouter();

  // Authentication
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  // Booking tab
  const [tab, setTab] = useState("upcoming");

  // API hook
  const {
    bookings: apiBookings,
    counts,
    pagination,
    loading,
    error,
    page,
    setPage,
    changeFilter,
    refreshBookings,
  } = useCustomerBookings({
    enabled: isAuthenticated,
    pageSize: 20,
  });

  /* -------------------------- Authentication check ------------------------ */

  useEffect(() => {
    const token = localStorage.getItem("access_token");

    setIsAuthenticated(Boolean(token));
    setIsCheckingAuth(false);
  }, []);

  /* ---------------------------- Login handlers ---------------------------- */

  const handleLoginSuccess = (result) => {
    const token =
      result?.access_token || localStorage.getItem("access_token");

    if (token) {
      setIsAuthenticated(true);
      setIsLoginOpen(false);
    }
  };

  const handleLoginClose = () => {
    // Closing the popup keeps the login-required screen visible.
    setIsLoginOpen(false);
  };

  /* ------------------------------ Tab handler ------------------------------ */

  const handleTabChange = (newTab) => {
    setTab(newTab);
    changeFilter(newTab);
  };

  /* ----------------------------- API bookings ----------------------------- */

  const bookings = useMemo(() => {
    return (apiBookings || []).map((booking) =>
      normalizeBooking(booking, tab)
    );
  }, [apiBookings, tab]);

  /* --------------------------- Session expiration ------------------------- */

  useEffect(() => {
    if (
      error &&
      (error === "SESSION_EXPIRED" ||
        error.toLowerCase().includes("session has expired") ||
        error.toLowerCase().includes("please login"))
    ) {
      localStorage.removeItem("access_token");
      localStorage.removeItem("refresh_token");
      localStorage.removeItem("user");

      setIsAuthenticated(false);
      setIsLoginOpen(false);
    }
  }, [error]);

  /* ------------------------------ Empty messages --------------------------- */

  const emptyText = {
    upcoming: [
      "No upcoming bookings",
      "When you book a service, it will show up here.",
    ],
    completed: [
      "No completed bookings yet",
      "Your past appointments will appear here.",
    ],
    cancelled: [
      "No cancelled bookings",
      "Nothing here. That is a good thing.",
    ],
  }[tab];

  /* --------------------------- Authentication loading ---------------------- */

  if (isCheckingAuth) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-[#f6f8fc]">
        <div className="h-9 w-9 animate-spin rounded-full border-4 border-[#134a8e]/20 border-t-[#134a8e]" />
      </div>
    );
  }

  /* ---------------------------- Not logged in UI --------------------------- */

  if (!isAuthenticated) {
    return (
      <>
        <LoginRequired
          onLogin={() => setIsLoginOpen(true)}
          onHome={() => router.push("/")}
        />

        <LoginModal
          open={isLoginOpen}
          onClose={handleLoginClose}
          onSuccess={handleLoginSuccess}
        />
      </>
    );
  }

  /* ----------------------------- Logged in UI ------------------------------ */

  return (
    <main className="w-full bg-[#f6f8fc] pb-12">
      <div className="mx-auto w-full max-w-[1628px] px-4 pt-5 sm:px-6 sm:pt-8 lg:px-20">

        {/* Heading */}
        <div className="flex items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              My bookings
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Manage your appointments in one place.
            </p>
          </div>

          <Link
            href="/"
            className="hidden h-10 shrink-0 items-center rounded-md bg-[#134a8e] px-5 text-sm font-semibold text-white transition hover:bg-[#0f3b72] sm:flex"
          >
            Book a service
          </Link>
        </div>

        {/* Tabs */}
        <div
          role="tablist"
          aria-label="Booking status"
          className="mt-5 grid grid-cols-3 gap-1 rounded-md border border-[#DAE2EC] bg-white p-1 sm:inline-grid sm:min-w-[440px]"
        >
          {tabs.map((t) => {
            const active = tab === t.key;

            return (
              <button
                key={t.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleTabChange(t.key)}
                className={`cursor-pointer flex h-10 items-center justify-center gap-1.5 rounded-[5px] px-2 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#134a8e]/40 ${
                  active
                    ? "bg-[#134a8e] text-white"
                    : "text-slate-600 hover:bg-[#f3f7fd]"
                }`}
              >
                {t.label}

                <span
                  className={`cursor-pointer min-w-5 rounded-full px-1.5 text-[11px] font-bold leading-5 ${
                    active
                      ? "bg-white/20 text-white"
                      : "bg-slate-100 text-slate-500"
                  }`}
                >
                  {counts?.[t.key] ?? 0}
                </span>
              </button>
            );
          })}
        </div>

        {/* Booking list */}
        <div role="tabpanel" className="mt-5">

          {/* Loading */}
          {loading && (
            <div className="flex min-h-[250px] items-center justify-center">
              <div className="h-9 w-9 animate-spin rounded-full border-4 border-[#134a8e]/20 border-t-[#134a8e]" />
            </div>
          )}

          {/* Error */}
          {!loading && error && (
            <div className="rounded-md border border-rose-200 bg-white px-6 py-10 text-center">
              <p className="text-sm font-medium text-rose-600">
                {error}
              </p>

              <button
                type="button"
                onClick={refreshBookings}
                className="cursor-pointer mt-4 h-10 rounded-md bg-[#134a8e] px-5 text-sm font-semibold text-white hover:bg-[#0f3b72]"
              >
                Try again
              </button>
            </div>
          )}

          {/* Booking cards */}
          {!loading && !error && bookings.length > 0 && (
            <div className="grid gap-4 lg:grid-cols-2">
              {bookings.map((b) => (
                <BookingCard
                  key={b.appointmentId}
                  booking={b}
                />
              ))}
            </div>
          )}

          {/* Empty state */}
          {!loading && !error && bookings.length === 0 && (
            <div className="flex flex-col items-center rounded-md border border-dashed border-[#c9d6ea] bg-white px-6 py-14 text-center">

              <span className="flex h-16 w-16 items-center justify-center rounded-md bg-[#e8eef9] text-[#134a8e]">
                <CalendarIcon />
              </span>

              <h2 className="mt-4 text-lg font-bold text-slate-900">
                {emptyText[0]}
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                {emptyText[1]}
              </p>

              <Link
                href="/"
                className="mt-5 flex h-10 items-center rounded-md bg-[#134a8e] px-6 text-sm font-semibold text-white transition hover:bg-[#0f3b72]"
              >
                Book a service
              </Link>
            </div>
          )}
        </div>

        {/* Pagination */}
        {!loading &&
          !error &&
          pagination &&
          pagination.total_pages > 1 && (
            <div className="mt-6 flex items-center justify-between gap-3">
              <p className="text-sm text-slate-500">
                Page {pagination.page} of {pagination.total_pages}
              </p>

              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={!pagination.has_previous}
                  onClick={() => setPage(page - 1)}
                  className="cursor-pointer h-9 rounded-md border border-[#DAE2EC] bg-white px-4 text-sm font-semibold text-slate-700 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Previous
                </button>

                <button
                  type="button"
                  disabled={!pagination.has_next}
                  onClick={() => setPage(page + 1)}
                  className="cursor-pointer h-9 rounded-md border border-[#DAE2EC] bg-white px-4 text-sm font-semibold text-slate-700 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            </div>
          )}
      </div>
    </main>
  );
}