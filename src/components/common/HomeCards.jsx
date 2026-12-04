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
  // Use ONLY branch_id for booking URL
  const href = item.branch_id
    ? `/appointment-booking/${item.branch_id}`
    : "#";

  // API has different field names for nearby and trending
  const name =
    item.business_name ||
    item.branch_name ||
    "Business";

  const image =
    item.branch_image_url ||
    item.business_image_url ||
    item.image_url ||
    item.image_urls?.[0];

  const address =
    item.branch_address ||
    item.address ||
    "";

  const branchName =
    item.branch_name ||
    item.city ||
    "Location available";

  const distance =
    typeof item.distance_km === "number"
      ? `${item.distance_km.toFixed(2)} km`
      : null;

  const rating =
    typeof item.rating === "number"
      ? item.rating
      : null;

  return (
    <article className="flex h-full flex-col rounded-md border border-white bg-white p-1.5 shadow-[0_2px_10px_-2px_rgba(19,74,142,0.18)] transition duration-300 sm:p-2 sm:hover:-translate-y-1 sm:hover:shadow-[0_14px_28px_-14px_rgba(19,74,142,0.4)] motion-reduce:transition-none motion-reduce:sm:hover:translate-y-0">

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
              alt={name}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
            />
          </Link>
        ) : (
          <div className="flex h-full w-full items-center justify-center text-sm font-medium text-[#134a8e]">
            {name}
          </div>
        )}
      </div>

      {/* Business Details */}
      <div className="flex flex-1 flex-col px-1 pb-0.5 pt-2.5">

        <h3 className="line-clamp-2 min-h-[2.5em] text-[13px] font-semibold leading-tight text-slate-900 sm:text-[15px]">
          <Link
            href={href}
            className="hover:text-[#134a8e] focus-visible:outline-none focus-visible:underline"
          >
            {name}
          </Link>
        </h3>

        <p className="mt-1 line-clamp-1 text-[12px] text-slate-500">
          {item.category_name || "Service"}
          {address ? `, ${address}` : ""}
        </p>

        {/* Rating and distance */}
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

          {distance && (
            <span className="shrink-0 text-slate-500">
              {distance}
            </span>
          )}
        </div>

        {/* Branch details */}
        <p className="mt-1.5 flex items-center gap-1.5 text-[11px] font-medium text-slate-500">
          <LocationIcon />
          <span className="truncate">
            {branchName}
          </span>
        </p>

        {/* Book Link */}
        <div className="mt-auto flex justify-end pt-2.5">
          <Link
            href={href}
            aria-disabled={!item.branch_id}
            className="rounded-md border border-[#134a8e] bg-[#134a8e] px-4 py-1.5 text-[11px] font-bold text-white transition hover:bg-white hover:text-[#134a8e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#134a8e]/50 active:scale-95"
          >
            Book Now
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function HomeCards({
  title = "Popular",
  button = "View All",
  buttonLink = "/services",
  businesses = [],
}) {
  return (
    <section
      aria-label={title}
      className="w-full py-5 sm:py-8"
    >
      <div className="mx-auto w-full max-w-[1628px] px-4 sm:px-6 lg:px-20">

        {/* Heading */}
        <div className="mb-3 flex items-center justify-between gap-4 sm:mb-5">
          <h2 className="text-lg font-bold tracking-tight text-slate-900 sm:text-2xl">
            {title}
          </h2>

          <Link
            href={buttonLink}
            className="shrink-0 text-sm font-semibold text-[#134a8e] hover:underline"
          >
            {button}
          </Link>
        </div>

        {/* Businesses */}
        {businesses.length > 0 ? (
          <div className="rounded-xl p-3 sm:rounded-none sm:p-0">
            <ul className="-mx-3 grid snap-x snap-mandatory auto-cols-[44%] grid-flow-col grid-rows-2 gap-3 overflow-x-auto px-3 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden min-[480px]:auto-cols-[34%] sm:mx-0 sm:auto-cols-auto sm:grid-flow-row sm:grid-rows-none sm:grid-cols-3 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4 lg:gap-5">
              {businesses.map((item) => (
                <li
                  key={item.branch_id}
                  className="snap-start"
                >
                  <ServiceItem item={item} />
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="rounded-md border border-dashed border-[#d5ddeb] bg-white px-4 py-10 text-center">
            <p className="text-sm font-medium text-slate-500">
              No businesses available right now.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}