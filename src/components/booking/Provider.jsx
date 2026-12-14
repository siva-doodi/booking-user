"use client";

import { OptionCard, StarIcon } from "../booking/BookingUI";

const avatarTones = [
  "bg-[#e6edf9] text-[#254e91]",
  "bg-[#ede6f6] text-[#62527f]",
  "bg-[#def1f7] text-[#1f6f9c]",
  "bg-[#fcefd6] text-[#a96a12]",
];

const initials = (name = "") =>
  name
    .split(" ")
    .filter(Boolean)
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

export default function Provider({
  providers = [],
  selected,
  onSelect,
  loading,
  error,
}) {
  if (loading) {
    return (
      <p className="py-6 text-center text-sm text-slate-500">
        Loading available providers...
      </p>
    );
  }

  if (error) {
    return (
      <p className="rounded-md bg-rose-50 p-4 text-sm text-rose-600">{error}</p>
    );
  }

  if (!providers.length) {
    return (
      <p className="rounded-md bg-slate-50 p-4 text-sm text-slate-500">
        No providers available for this service.
      </p>
    );
  }

  return (
    <div role="radiogroup" aria-label="Provider" className="grid gap-3 sm:grid-cols-2">
      {providers.map((provider, i) => {
        const rating = provider.rating ?? provider.average_rating;

        return (
          <OptionCard
            key={provider.id}
            selected={selected?.id === provider.id}
            onClick={() => onSelect(provider)}
          >
            {provider.photo_url ? (
              <img
                src={provider.photo_url}
                alt={provider.name}
                loading="lazy"
                className="h-12 w-12 shrink-0 rounded-md object-cover"
              />
            ) : (
              <span
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-md text-sm font-bold ${
                  avatarTones[i % avatarTones.length]
                }`}
              >
                {initials(provider.name)}
              </span>
            )}

            <div className="min-w-0 flex-1">
              <p className="truncate font-bold text-slate-900">{provider.name}</p>
              <p className="line-clamp-1 text-[13px] text-slate-500">
                {provider.role || "Service provider"}
              </p>

              {(rating || provider.exp) && (
                <p className="mt-1 flex items-center gap-1 text-xs font-semibold text-slate-700">
                  {rating ? (
                    <>
                      <StarIcon /> {Number(rating).toFixed(1)}
                    </>
                  ) : null}
                  {provider.exp && (
                    <span className="font-normal text-slate-500">
                      {rating ? "· " : ""}
                      {provider.exp}
                    </span>
                  )}
                </p>
              )}
            </div>
          </OptionCard>
        );
      })}
    </div>
  );
}