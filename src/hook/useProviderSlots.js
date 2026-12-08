"use client";

import { useEffect, useState } from "react";
import { getProviderAvailableSlots } from "@/services/businessDetails";

export default function useProviderSlots(
  branchId,
  providerId,
  serviceId,
  appointmentDate
) {
  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!branchId || !providerId || !serviceId || !appointmentDate) {
      setSlots([]);
      setError("");
      return;
    }

    const controller = new AbortController();

    const fetchSlots = async () => {
      setLoading(true);
      setError("");
      setSlots([]);

      try {
        const data = await getProviderAvailableSlots(
          branchId,
          providerId,
          serviceId,
          appointmentDate,
          controller.signal
        );

        // New API returns strings: ["3:00 PM", "3:15 PM"]
        const availableSlots = Array.isArray(data?.available_slots)
          ? data.available_slots
          : [];

        setSlots(availableSlots);
      } catch (err) {
        if (err.code !== "ERR_CANCELED") {
          setError(
            err.response?.data?.message ||
              "Unable to load available time slots."
          );
          setSlots([]);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchSlots();

    return () => controller.abort();
  }, [branchId, providerId, serviceId, appointmentDate]);

  return { slots, loading, error };
}