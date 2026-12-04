"use client";

import { useMemo, useState } from "react";

export default function useBusinessDetails(
  business,
  initialBranchId = ""
) {
  const branches = business?.nearby_branches || [];

  const [selectedBranchId, setSelectedBranchId] = useState(
    initialBranchId || branches[0]?.branch_id || ""
  );

  const selectedBranch = useMemo(() => {
    return (
      branches.find(
        (branch) => branch.branch_id === selectedBranchId
      ) ||
      branches[0] ||
      null
    );
  }, [branches, selectedBranchId]);

  // Services belonging to the selected branch
  const services = selectedBranch?.services || [];

  // Business and branch images
  const galleryImages = [
    ...(business?.media || []).map((item) => item.file_url),

    ...(selectedBranch?.images || []).map(
      (item) => item.image_url
    ),
  ].filter(Boolean);

  return {
    business,
    branches,
    selectedBranch,
    selectedBranchId,
    setSelectedBranchId,
    services,
    galleryImages,
  };
}