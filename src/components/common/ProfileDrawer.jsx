
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

/* ---------- Icons ---------- */

function Icon({ children, className = "h-5 w-5" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

const CloseIcon = (props) => (
  <Icon {...props}>
    <path d="m18 6-12 12M6 6l12 12" />
  </Icon>
);

const BookingIcon = (props) => (
  <Icon {...props}>
    <rect x="3" y="5" width="18" height="16" rx="2" />
    <path d="M16 3v4M8 3v4M3 10h18" />
    <path d="m9 15 2 2 4-4" />
  </Icon>
);

const UserIcon = (props) => (
  <Icon {...props}>
    <circle cx="12" cy="8" r="4" />
    <path d="M5 21a7 7 0 0 1 14 0" />
  </Icon>
);

const MailIcon = (props) => (
  <Icon {...props}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </Icon>
);

const PhoneIcon = (props) => (
  <Icon {...props}>
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
  </Icon>
);

const LogoutIcon = (props) => (
  <Icon {...props}>
    <path d="M10 17l5-5-5-5M15 12H3" />
    <path d="M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6" />
  </Icon>
);

const ArrowIcon = () => (
  <Icon className="h-5 w-5 text-slate-500">
    <path d="m9 18 6-6-6-6" />
  </Icon>
);

/* ---------- Helper Functions ---------- */

function getMemberSince(user) {
  const dateValue =
    user?.created_at ||
    user?.createdAt ||
    user?.joined_at;

  if (!dateValue) return "Slotly customer";

  const date = new Date(dateValue);

  if (Number.isNaN(date.getTime())) {
    return "Slotly customer";
  }

  return `Member since ${date.toLocaleDateString("en-IN", {
    month: "short",
    year: "numeric",
  })}`;
}

/* ---------- Account Menu Item ---------- */

function AccountRow({ icon: RowIcon, label, href, onClick }) {
  const content = (
    <>
      <span className="flex items-center gap-4">
        <RowIcon className="h-5 w-5 shrink-0 text-slate-800" />

        <span className="text-[15px] font-medium text-slate-800">
          {label}
        </span>
      </span>

      <ArrowIcon />
    </>
  );

  const className =
    "flex min-h-[62px] w-full items-center justify-between border-b border-slate-200 px-5 text-left transition hover:bg-slate-50";

  if (href) {
    return (
      <Link href={href} onClick={onClick} className={className}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={className}
    >
      {content}
    </button>
  );
}

/* ---------- Profile Details ---------- */

function DetailItem({ icon: ItemIcon, label, value }) {
  return (
    <div className="flex items-center gap-3 border-b border-slate-100 px-4 py-3.5 last:border-0">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#eef3fb] text-[#134a8e]">
        <ItemIcon className="h-[18px] w-[18px]" />
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-xs text-slate-400">{label}</p>

        <p className="mt-0.5 break-words text-sm font-semibold text-slate-800">
          {value || "Not added"}
        </p>
      </div>
    </div>
  );
}

/* ---------- Profile Drawer ---------- */

export default function ProfileDrawer({
  open,
  user,
  onClose,
  onLogout,
  onLogin,
}) {
  const [language, setLanguage] = useState("English");
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    if (!open) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        onClose?.();
      }
    };

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100]">

      {/* Background Overlay */}
      <button
        type="button"
        aria-label="Close account"
        onClick={onClose}
        className="absolute inset-0 bg-black/40 backdrop-blur-[1px]"
      />

      {/* Drawer */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="account-title"
        className="absolute right-0 top-0 flex h-full w-full max-w-[380px] flex-col overflow-hidden bg-white shadow-2xl"
      >

        {/* Header */}
        <header className="flex h-[68px] shrink-0 items-center justify-between border-b border-slate-100 px-5">
          <h2
            id="account-title"
            className="text-xl font-bold text-[#134a8e]"
          >
            Account
          </h2>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-9 w-9 items-center justify-center rounded-full text-slate-800 transition hover:bg-slate-100"
          >
            <CloseIcon className="h-6 w-6" />
          </button>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto">

          {user ? (
            <>
              {/* Appointment Booking Banner */}
              <div className="relative h-[150px] overflow-hidden bg-[#143b75]">

                <img
                  src="https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=800&q=85"
                  alt="Appointment planning"
                  className="absolute inset-0 h-full w-full object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-r from-[#102e60]/95 via-[#143b75]/75 to-[#143b75]/20" />

                <div className="absolute inset-0 flex flex-col justify-end p-5 text-white">

                  <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-100">
                    Your Slotly Account
                  </p>

                  <h3 className="mt-1 text-lg font-bold">
                    Book your next appointment
                  </h3>

                  <div className="mt-3 flex items-center gap-2">
                    <PhoneIcon className="h-4 w-4 shrink-0" />

                    <p className="text-sm font-semibold tracking-wide">
                      {user.phone || "Phone number not added"}
                    </p>
                  </div>

                  <p className="mt-1 text-xs text-white/80">
                    {getMemberSince(user)}
                  </p>
                </div>
              </div>


              {/* My Details */}
              <section className="pt-5">

                <h3 className="px-5 pb-4 text-xl font-bold text-[#134a8e]">
                  My details
                </h3>

                {/* Bookings */}
                <AccountRow
                  icon={BookingIcon}
                  label="Bookings"
                  href="/bookings"
                  onClick={onClose}
                />

                {/* Personal Information */}
                <AccountRow
                  icon={UserIcon}
                  label="Personal information"
                  onClick={() => setShowDetails((prev) => !prev)}
                />
                <AccountRow
                  icon={UserIcon}
                  label="logout"
                   onClick={onLogout}
                />
                
                {/* Expanded Personal Details */}
                {showDetails && (
                  <div className="bg-slate-50 px-4 py-2">
                    <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
                      <DetailItem
                        icon={UserIcon}
                        label="Full name"
                        value={user.name}
                      />

                      <DetailItem
                        icon={MailIcon}
                        label="Email address"
                        value={user.email}
                      />

                      <DetailItem
                        icon={PhoneIcon}
                        label="Phone number"
                        value={user.phone}
                      />
                    </div>
                  </div>
                )}

              </section>
            </>
          ) : (
            /* Guest Account */
            <div className="flex min-h-[350px] flex-col items-center justify-center px-6 text-center">

              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#eef3fb] text-[#134a8e]">
                <UserIcon className="h-8 w-8" />
              </div>

              <h3 className="mt-4 text-lg font-bold text-slate-900">
                Welcome to Slotly
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                Login to manage your appointments and personal information.
              </p>

              <button
                type="button"
                onClick={onLogin}
                className="mt-5 w-full max-w-[260px] rounded-lg bg-[#134a8e] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#103b73]"
              >
                Login / Sign up
              </button>

            </div>
          )}

        </div>

        {/* Logout Footer */}
       

      </aside>
    </div>
  );
}
