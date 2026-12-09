"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { LoginModal } from "..";

/* ---------- Icons ---------- */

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

function ChevronIcon({ className = "" }) {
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
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

/* ---------- Header ---------- */

export default function Header({ city = "Hyderabad" }) {
  const [query, setQuery] = useState("");
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [redirectAfterLogin, setRedirectAfterLogin] = useState(false);

  const router = useRouter();
  const pathname = usePathname();

  // Sync search input with URL when opening search page
  useEffect(() => {
    if (pathname !== "/search") return;

    const params = new URLSearchParams(window.location.search);
    const urlQuery = params.get("q") || "";

    setQuery(urlQuery);
  }, [pathname]);

  // Automatic search with 500ms debounce
  useEffect(() => {
    if (pathname !== "/search") return;

    const searchValue = query.trim();

    const timer = setTimeout(() => {
      const params = new URLSearchParams(window.location.search);
      const currentQuery = params.get("q") || "";

      // Minimum 3 characters required
      if (searchValue.length >= 3) {
        // Avoid unnecessary navigation
        if (currentQuery === searchValue) return;

        params.set("q", searchValue);

        // Search keyword takes priority over category
        params.delete("category_name");

        router.replace(`/search?${params.toString()}`, {
          scroll: false,
        });
      } else {
        // Remove old search query if input is cleared or below 3 chars
        if (currentQuery) {
          params.delete("q");

          const remainingParams = params.toString();

          router.replace(
            remainingParams ? `/search?${remainingParams}` : "/search",
            { scroll: false }
          );
        }
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [query, pathname, router]);

  // Navigate to search page when input receives focus
  const handleSearchFocus = () => {
    if (pathname !== "/search") {
      router.push("/search");
    }
  };

  const handleSearchClick = () => {
    if (pathname !== "/search") {
      router.push("/search");
    }
  };

  // Submit search immediately when Enter is pressed
  const onSubmit = (e) => {
    e.preventDefault();

    const searchValue = query.trim();

    if (searchValue.length < 3) {
      if (pathname !== "/search") {
        router.push("/search");
      }
      return;
    }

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
        <div className="mx-auto flex w-full max-w-[1628px] flex-wrap items-center gap-x-3 gap-y-2.5 px-4 py-3 sm:h-16 sm:flex-nowrap sm:gap-5 sm:px-6 sm:py-0 lg:px-20">
          {/* Logo */}
          <Link
            href="/"
            className="order-1 shrink-0 text-2xl font-extrabold leading-none tracking-tight text-[#134a8e] sm:text-[28px]"
          >
            Slotly
          </Link>

          {/* Search (BookMyShow style: plain bar, no attached button) */}
          <form
            onSubmit={onSubmit}
            role="search"
            className="order-last w-full min-w-0 sm:order-2 sm:w-auto sm:flex-1 lg:w-[65%] lg:flex-none"
          >
            <label className="flex h-10 items-center gap-3 rounded-md border border-[#e0e0e0] bg-white px-3 text-slate-500 transition focus-within:border-[#134a8e] focus-within:ring-2 focus-within:ring-[#134a8e]/20 sm:px-4">
              <SearchIcon className="h-5 w-5 shrink-0" />

              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onFocus={handleSearchFocus}
                onClick={handleSearchClick}
                placeholder="Search doctors, car wash, salons"
                className="h-full w-full min-w-0 bg-transparent text-base text-slate-800 placeholder:text-[14px] placeholder:text-slate-400 focus:outline-none"
              />
            </label>
          </form>

          {/* Right side: City + My bookings */}
          <div className="order-2 ml-auto flex shrink-0 items-center gap-3 sm:order-3 sm:gap-5">
            {/* City */}
            <button
              type="button"
              className="flex items-center gap-1 text-sm font-medium text-slate-800 hover:text-[#134a8e] sm:hidden lg:flex"
            >
              <span className="max-w-[110px] truncate">{city}</span>
              <ChevronIcon className="h-4 w-4 text-slate-500" />
            </button>

            {/* My bookings */}
            <button
              type="button"
              onClick={handleBookingsClick}
              aria-label="My bookings"
              className="cursor-pointer order-5 flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-[#e8eef9] text-[#134a8e] transition hover:bg-[#dbe5f6]"
            >
              <BookingsIcon className="h-5 w-5" />
            </button>
          </div>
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