import Link from "next/link";

function StarIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="currentColor"
      className="h-3.5 w-3.5 text-amber-500"
      aria-hidden="true"
    >
      <path d="M10 1.5l2.6 5.5 6 .8-4.4 4.2 1.1 6L10 15.1 4.7 18l1.1-6L1.4 7.8l6-.8L10 1.5Z" />
    </svg>
  );
}

function LocationIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className="h-3.5 w-3.5 shrink-0"
      aria-hidden="true"
    >
      <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </svg>
  );
}

function ServiceItem({ item }) {
  const href = `/service/${item.business_id}`;

  const image = item.image_url || item.image_urls?.[0];

  const rating =
    typeof item.rating === "number" ? item.rating : null;

  const location = [
    item.address,
    item.city,
  ]
    .filter(Boolean)
    .join(", ");

  const branchName = item.branches?.[0]?.branch_name;

  return (
    <article className="flex h-full flex-col rounded-md border border-white p-1.5 shadow-[0_2px_10px_-2px_rgba(19,74,142,0.18)] transition duration-300 sm:p-2 sm:hover:-translate-y-1 sm:hover:shadow-[0_14px_28px_-14px_rgba(19,74,142,0.4)]">

      {/* Image */}
      <div className="group relative aspect-square overflow-hidden rounded-sm bg-gradient-to-br from-[#e6edf9] to-[#cfdcf3] sm:aspect-[4/3]">
        {image ? (
          <Link
            href={href}
            tabIndex={-1}
            aria-hidden="true"
            className="block h-full w-full"
          >
            <img
              src={image}
              alt={item.name || "Business"}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </Link>
        ) : (
          <div className="flex h-full w-full items-center justify-center px-3 text-center text-sm font-medium text-[#134a8e]">
            {item.name}
          </div>
        )}
      </div>

      {/* Details */}
      <div className="flex flex-1 flex-col px-1 pb-0.5 pt-2.5">

        <h3 className="line-clamp-2 min-h-[2.5em] text-[13px] font-semibold leading-tight text-slate-900 sm:text-[15px]">
          <Link href={href} className="hover:text-[#134a8e]">
            {item.name}
          </Link>
        </h3>

        <p className="mt-1 line-clamp-1 text-[12px] text-slate-500">
          {item.category_name || item.category?.name || "Service"}
        </p>

        {/* Rating */}
        <div className="mt-1.5 flex items-center justify-between gap-2 text-[12px]">
          {rating !== null ? (
            <span className="flex items-center gap-1 font-bold text-slate-800">
              <StarIcon />
              {rating.toFixed(1)}
            </span>
          ) : (
            <span className="text-[11px] text-slate-400">
              No ratings yet
            </span>
          )}
        </div>

        {/* Location */}
        <p className="mt-1.5 flex items-center gap-1.5 text-[11px] font-medium text-slate-500">
          <LocationIcon />
          <span className="truncate">
            {branchName || location || "Location available"}
          </span>
        </p>

        {/* Book */}
        <div className="mt-auto flex justify-end pt-2.5">
          <Link
            href={`${href}/book`}
            className="rounded-md border border-[#134a8e] bg-[#134a8e] px-4 py-1.5 text-[11px] font-bold text-white transition hover:bg-white hover:text-[#134a8e] sm:text-[12px]"
          >
            Book Now
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function ServiceCard({
  title,
  button,
  buttonLink = "/services",
  businesses = [],
}) {
  return (
    <section className="w-full bg-white py-5 sm:py-8">
      <div className="mx-auto w-full max-w-[1628px] px-4 sm:px-6 lg:px-20">

        {(title || button) && (
          <div className="mb-4 flex items-center justify-between">
            {title && (
              <h2 className="text-lg font-bold text-slate-900 sm:text-xl">
                {title}
              </h2>
            )}

            {button && (
              <Link
                href={buttonLink}
                className="text-sm font-semibold text-[#134a8e] transition hover:underline"
              >
                {button}
              </Link>
            )}
          </div>
        )}

        {businesses.length > 0 ? (
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
            {businesses.map((item) => (
              <li key={item.business_id}>
                <ServiceItem item={item} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="rounded-md border border-dashed border-[#d5ddeb] bg-white px-4 py-12 text-center">
            <p className="text-sm font-medium text-slate-600">
              No businesses found.
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Try another search or category.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}