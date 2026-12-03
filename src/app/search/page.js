import { Suspense } from "react";
import { SearchContent } from "@/components";

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F6F7F9]" />}>
      <SearchContent />
    </Suspense>
  );
}