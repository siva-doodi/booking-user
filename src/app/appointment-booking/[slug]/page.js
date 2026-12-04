"use client";

import { useParams, useSearchParams } from "next/navigation";

export default function ServicePage() {
  const params = useParams();
  const searchParams = useSearchParams();

  const slug = params.slug;
  const businessId = searchParams.get("business_id");
  const branchId = searchParams.get("branch_id");

  return (
    <div>
      <h1>Service Details</h1>

      <p>Slug: {slug}</p>
      <p>Business ID: {businessId}</p>
      <p>Branch ID: {branchId}</p>
    </div>
  );
}