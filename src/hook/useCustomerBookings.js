
"use client";

import { useCallback, useEffect, useState } from "react";
import { getCustomerBookings } from "@/services/bookingService";

const initialCounts = {
  upcoming: 0,
  completed: 0,
  cancelled: 0,
};

export default function useCustomerBookings({
  enabled = true,
  pageSize = 20,
} = {}) {
  const [bookings, setBookings] = useState([]);
  const [counts, setCounts] = useState(initialCounts);
  const [pagination, setPagination] = useState(null);

  const [bookingFilter, setBookingFilter] = useState("upcoming");
  const [page, setPage] = useState(1);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchBookings = useCallback(async () => {
    if (!enabled) {
      setBookings([]);
      setCounts(initialCounts);
      setPagination(null);
      setLoading(false);
      return;
    }

    const token = localStorage.getItem("access_token");

    if (!token) {
      setBookings([]);
      setCounts(initialCounts);
      setPagination(null);
      setError("Please login to view your bookings.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const result = await getCustomerBookings({
        bookingFilter,
        page,
        pageSize,
      });

      setBookings(result.bookings || []);
      setCounts(result.counts || initialCounts);
      setPagination(result.pagination || null);
    } catch (err) {
      const status = err.response?.status;

      if (
        status === 401 ||
        status === 403 ||
        err.message === "SESSION_EXPIRED"
      ) {
        localStorage.removeItem("access_token");
        localStorage.removeItem("refresh_token");
        localStorage.removeItem("user");

        setBookings([]);
        setCounts(initialCounts);
        setPagination(null);
        setError("SESSION_EXPIRED");
      } else {
        setError(
          err.response?.data?.message ||
          err.message ||
          "Unable to load bookings. Please try again."
        );
      }
    } finally {
      setLoading(false);
    }
  }, [enabled, bookingFilter, page, pageSize]);

  useEffect(() => {
    fetchBookings();
  }, [fetchBookings]);

  const changeFilter = (filter) => {
    setBookingFilter(filter);
    setPage(1);
  };

  return {
    bookings,
    counts,
    pagination,
    bookingFilter,
    page,
    loading,
    error,
    setPage,
    changeFilter,
    refreshBookings: fetchBookings,
  };
}
