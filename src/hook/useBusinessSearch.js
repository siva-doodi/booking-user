"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function useBusinessSearch(initialQuery = "") {
  const router = useRouter();
  const [searchText, setSearchText] = useState(initialQuery);

  const handleSearch = (event) => {
    event.preventDefault();

    const value = searchText.trim();

    if (!value) return;

    router.push(`/search?q=${encodeURIComponent(value)}`);
  };

  return {
    searchText,
    setSearchText,
    handleSearch,
  };
}