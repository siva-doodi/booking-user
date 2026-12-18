"use client";

import { useEffect, useState } from "react";

const CACHE_KEY = "live_location_v1";

// Builds a short readable label such as "KPHB Colony, Hyderabad, Telangana"
function buildLabel(data) {
  const a = data?.address || {};

  const spot =
    a.railway ||
    a.public_transport ||
    a.amenity ||
    a.suburb ||
    a.neighbourhood ||
    a.quarter ||
    a.road;

  const city = a.city || a.town || a.village || a.city_district || a.state_district;

  return [spot, city, a.state]
    .filter(Boolean)
    .filter((part, i, arr) => arr.indexOf(part) === i)
    .join(", ");
}

export default function LiveLocation({ fallback = "Hyderabad, Telangana" }) {
  const [label, setLabel] = useState(fallback);

  useEffect(() => {
    if (typeof navigator === "undefined" || !navigator.geolocation) return;

    // Reuse the last result for this tab to avoid repeated lookups
    try {
      const cached = sessionStorage.getItem(CACHE_KEY);
      if (cached) {
        setLabel(cached);
        return;
      }
    } catch {}

    let cancelled = false;
    const controller = new AbortController();

    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${coords.latitude}&lon=${coords.longitude}&zoom=18&addressdetails=1`,
            { signal: controller.signal, headers: { Accept: "application/json" } }
          );
          if (!res.ok) return;

          const text = buildLabel(await res.json());
          if (!text || cancelled) return;

          setLabel(text);
          try {
            sessionStorage.setItem(CACHE_KEY, text);
          } catch {}
        } catch {
          // keep fallback on any error
        }
      },
      () => {
        // permission denied or unavailable: keep fallback
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 300000 }
    );

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, []);

  return <span>{label}</span>;
}