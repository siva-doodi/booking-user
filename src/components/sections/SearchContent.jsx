"use client";

import { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { ServiceCard } from "@/components";

function SearchIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}

export default function SearchPage() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const query = searchParams.get("q") || "";
  const [searchText, setSearchText] = useState(query);

  useEffect(() => {
    setSearchText(query);
  }, [query]);

  const handleSearch = (e) => {
    e.preventDefault();

    const value = searchText.trim();

    if (!value) return;

    router.push(`/search?q=${encodeURIComponent(value)}`);
  };

  return (
    <main className="min-h-screen bg-[#F6F7F9]">

      {/* Search Section */}
      <section className="w-full bg-white py-5 sm:py-6">
        <div className="mx-auto max-w-[1628px] px-4 sm:px-6 lg:px-20">
          {/* Search Keyword */}
          <div className="mt-5">
            <h1 className="text-lg font-bold text-slate-900 sm:text-2xl">
              Search results for "{query}"
            </h1>
          </div>

        </div>
      </section>

      {/* Service Cards */}
      <ServiceCard />

    </main>
  );
}