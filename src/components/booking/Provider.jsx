
"use client";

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
      <p className="rounded-md bg-rose-50 p-4 text-sm text-rose-600">
        {error}
      </p>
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
      {providers.map((provider) => {
        const active = selected?.id === provider.id;

        return (
          <button
            key={provider.id}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onSelect(provider)}
            className={`flex items-center gap-3 rounded-md border p-4 text-left ${
              active
                ? "border-[#134a8e] bg-[#f3f7fd] ring-1 ring-[#134a8e]"
                : "border-[#d5d5d5] hover:border-[#134a8e]"
            }`}
          >
            {provider.photo_url ? (
              <img
                src={provider.photo_url}
                alt={provider.name}
                loading="lazy"
                className="h-12 w-12 shrink-0 rounded-md object-cover"
              />
            ) : (
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-[#e8eef9] font-bold text-[#134a8e]">
                {provider.name?.slice(0, 2).toUpperCase()}
              </span>
            )}

            <div className="min-w-0 flex-1">
              <p className="truncate font-bold text-slate-900">
                {provider.name}
              </p>

              <p className="text-[13px] text-slate-500">
                {provider.role || "Service provider"}
              </p>

              {provider.exp && (
                <p className="mt-1 text-xs text-slate-600">
                  {provider.exp} experience
                </p>
              )}
            </div>

            <span className={`h-5 w-5 shrink-0 rounded-full border-2 ${
              active
                ? "border-[#134a8e] bg-[#134a8e]"
                : "border-slate-300"
            }`} />
          </button>
        );
      })}
    </div>
  );
}
