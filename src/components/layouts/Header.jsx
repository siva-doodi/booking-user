"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { LoginModal } from "..";

function PinIcon({ className = "" }) {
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
      <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </svg>
  );
}

function SearchIcon({ className = "" }) {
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
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}

function BookingsIcon({ className = "" }) {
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
      <path d="M6 3h12v18l-2.4-1.6L13.2 21 12 20l-1.2 1-2.4-1.6L6 21V3Z" />
      <path d="M9.5 8h5M9.5 12h5" />
    </svg>
  );
}

export default function Header({ city = "Hyderabad" }) {
  const [query, setQuery] = useState("");
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [redirectAfterLogin, setRedirectAfterLogin] = useState(false);

  const router = useRouter();

  const onSubmit = (e) => {
    e.preventDefault();

    const searchValue = query.trim();

    if (!searchValue) return;

    router.push(`/search?q=${encodeURIComponent(searchValue)}`);
  };

  // Check login before opening bookings
  const handleBookingsClick = () => {
    const token = localStorage.getItem("access_token");

    if (token) {
      router.push("/bookings");
    } else {
      setRedirectAfterLogin(true);
      setIsLoginOpen(true);
    }
  };

  // Login success
  const handleLoginSuccess = (result) => {
    console.log("Login successful:", result);

    if (redirectAfterLogin) {
      setRedirectAfterLogin(false);
      router.push("/bookings");
    }
  };

  return (
    <>
      <header className="w-full border-b border-[#DAE2EC] bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-3 gap-y-2.5 px-4 py-3 sm:h-16 sm:flex-nowrap sm:gap-5 sm:px-6 sm:py-0 lg:px-20">

          {/* Logo */}
          <Link
            href="/"
            className="order-1 shrink-0 text-2xl font-extrabold leading-none tracking-tight text-[#134a8e] sm:text-[28px]"
          >
            Book<span className="text-slate-500">I</span>t
          </Link>

          {/* Location */}
          <button
            type="button"
            className="order-2 flex min-w-0 flex-1 items-center gap-1 text-sm font-medium text-slate-700 hover:text-[#134a8e] sm:order-4 sm:hidden lg:flex lg:flex-none"
          >
            <PinIcon className="h-[18px] w-[18px] shrink-0" />
            <span className="truncate">{city}</span>
          </button>

          {/* Search */}
          <form
            onSubmit={onSubmit}
            role="search"
            className="order-last w-full min-w-0 sm:order-3 sm:w-auto sm:flex-1"
          >
            <label className="flex h-10 items-center gap-3 rounded-sm border border-[#d5d5d5] px-3 text-slate-500 focus-within:ring-2 focus-within:ring-[#134a8e]/40 sm:px-4">
              <button type="submit" aria-label="Search" className="shrink-0">
                <SearchIcon className="h-5 w-5" />
              </button>

              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onFocus={() => router.push("/search")}
                placeholder="Search doctors, car wash, salons"
                className="w-full min-w-0 bg-transparent text-base text-slate-800 placeholder:text-[13px] placeholder:text-slate-500 focus:outline-none sm:placeholder:text-[12px]"
              />
            </label>
          </form>

          {/* My bookings */}
          <button
            type="button"
            onClick={handleBookingsClick}
            aria-label="My bookings"
            className="order-5 flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-[#e8eef9] text-[#134a8e] transition hover:bg-[#dbe5f6]"
          >
            <BookingsIcon className="h-5 w-5" />
          </button>

          {/* Login / Sign up */}
          <button
            type="button"
            onClick={() => {
              setRedirectAfterLogin(false);
              setIsLoginOpen(true);
            }}
            className="order-6 flex h-10 shrink-0 items-center whitespace-nowrap rounded-sm bg-[#134a8e] px-4 text-sm font-semibold text-white transition hover:bg-[#0f3b72] sm:px-5"
          >
            <span className="sm:hidden">Login</span>
            <span className="hidden sm:inline">Login / Sign up</span>
          </button>
        </div>
      </header>

      {/* Login Popup */}
      <LoginModal
        open={isLoginOpen}
        onClose={() => {
          setIsLoginOpen(false);
          setRedirectAfterLogin(false);
        }}
        onSuccess={handleLoginSuccess}
      />
    </>
  );
}