
"use client";

import { useEffect, useState } from "react";
import { getServiceStaff } from "@/services/businessDetails";

export default function useServiceStaff(branchId, serviceId) {
  const [staff, setStaff] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!branchId || !serviceId) {
      setStaff([]);
      return;
    }

    const controller = new AbortController();

    const fetchStaff = async () => {
      setLoading(true);
      setError("");

      try {
        const data = await getServiceStaff(
          branchId,
          serviceId,
          controller.signal
        );

        setStaff(data?.staff || []);
      } catch (err) {
        if (err.code !== "ERR_CANCELED") {
          setError(
            err.response?.data?.message || "Unable to load providers"
          );
          setStaff([]);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchStaff();

    return () => controller.abort();
  }, [branchId, serviceId]);

  return { staff, loading, error };
}
