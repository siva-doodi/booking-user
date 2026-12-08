"use client";

import { useMemo } from "react";

const toISO = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

// Get hour from API time: "3:00 PM" -> 15
const getHour = (time) => {
  const match = String(time).trim().match(
    /^(\d{1,2}):(\d{2})\s*(AM|PM)$/i
  );

  if (!match) return -1;

  let hour = Number(match[1]);
  const period = match[3].toUpperCase();

  if (hour < 1 || hour > 12) return -1;

  if (period === "AM") {
    return hour === 12 ? 0 : hour;
  }

  return hour === 12 ? 12 : hour + 12;
};

export default function DateTime({
  date,
  slot,
  slots = [],
  loading,
  error,
  onDateChange,
  onSlotChange,
  formatTime,
}) {
  const days = useMemo(() => {
    const start = new Date();
    start.setHours(0, 0, 0, 0);

    return Array.from({ length: 14 }, (_, i) => {
      const day = new Date(start);
      day.setDate(start.getDate() + i);
      return day;
    });
  }, []);

  // Group API time strings
  const groups = useMemo(() => {
    const result = {
      Morning: [],
      Afternoon: [],
      Evening: [],
    };

    slots.forEach((item) => {
      const hour = getHour(item);

      if (hour < 0) return;

      const label =
        hour < 12
          ? "Morning"
          : hour < 16
            ? "Afternoon"
            : "Evening";

      result[label].push(item);
    });

    return result;
  }, [slots]);

  return (
    <div>
      {/* Select date */}
      <p className="mb-2 text-sm font-semibold text-slate-800">
        Select date
      </p>

      <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:grid sm:grid-cols-7 sm:overflow-visible sm:px-0">
        {days.map((day, i) => {
          const active = date && toISO(date) === toISO(day);

          return (
            <button
              key={toISO(day)}
              type="button"
              aria-pressed={!!active}
              onClick={() => onDateChange(day)}
              className={`flex w-[68px] shrink-0 flex-col items-center rounded-md border py-2.5 sm:w-auto ${
                active
                  ? "border-[#134a8e] bg-[#134a8e] text-white"
                  : "border-[#d5d5d5] bg-white text-slate-800"
              }`}
            >
              <span className="text-xs">
                {i === 0
                  ? "Today"
                  : day.toLocaleDateString("en-IN", {
                      weekday: "short",
                    })}
              </span>

              <span className="text-xl font-bold">
                {day.getDate()}
              </span>

              <span className="text-xs">
                {day.toLocaleDateString("en-IN", {
                  month: "short",
                })}
              </span>
            </button>
          );
        })}
      </div>

      {/* Available time slots */}
      <div className="mt-6">
        {!date ? (
          <p className="rounded-md bg-[#f3f7fd] px-4 py-3 text-sm text-slate-600">
            Select a date to see available time slots.
          </p>
        ) : loading ? (
          <p className="py-6 text-center text-sm text-slate-500">
            Loading available slots...
          </p>
        ) : error ? (
          <p className="rounded-md bg-rose-50 p-4 text-sm text-rose-600">
            {error}
          </p>
        ) : slots.length === 0 ? (
          <p className="rounded-md bg-slate-50 p-4 text-sm text-slate-500">
            No available slots for this date.
          </p>
        ) : (
          <div className="space-y-5">
            {Object.entries(groups).map(([label, items]) => {
              if (items.length === 0) return null;

              return (
                <div key={label}>
                  <p className="mb-2 text-sm font-semibold text-slate-800">
                    {label}
                  </p>

                  <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-5">
                    {items.map((item) => {
                      const active = slot === item;

                      return (
                        <button
                          key={item}
                          type="button"
                          aria-pressed={active}
                          onClick={() => onSlotChange(item)}
                          className={`h-10 rounded-md border text-sm font-semibold ${
                            active
                              ? "border-[#134a8e] bg-[#134a8e] text-white"
                              : "border-[#d5d5d5] bg-white text-slate-800 hover:border-[#134a8e]"
                          }`}
                        >
                          {formatTime(item)}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}