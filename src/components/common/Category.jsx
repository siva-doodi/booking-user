"use client";

import Link from "next/link";
import { useRef } from "react";

/*
  Fallback data. Normally categories come from the API.
*/
const defaultCategories = [
  { category_id: "c6e0e79e-6b0c-4cdd-b114-379b481da2d5", name: "Beauty Parlour", slug: "beauty-parlour" },
  { category_id: "47387316-d47c-46f3-ad84-a26ebc292f65", name: "Car Wash", slug: "car-wash" },
  { category_id: "e960a9cb-5074-4078-819e-b224beb759e1", name: "CA", slug: "chartered-accountant" },
  { category_id: "aecb0940-557e-4266-b065-82f7f2dd91b6", name: "Hospital", slug: "hospital" },
  { category_id: "eead897b-3ff7-4e4c-a163-213e70ba1b37", name: "Law", slug: "law" },
  { category_id: "b89d2bd2-c2f2-4926-8df6-6a76a7a4f6da", name: "Pet Care", slug: "pet-care" },
  { category_id: "2b6b0f45-76a7-42d6-b7b0-69b23dc0fae1", name: "saloon", slug: "saloon" },
];

/*
  Convert API slugs into readable URL slugs.
  The category ID is added separately to the URL.
*/
function getCategoryUrlSlug(category) {
  const slugMap = {
    "beauty-parlour": "beauty",
    hospital: "hospitals",
    saloon: "salons",
  };

  return slugMap[category.slug] || category.slug;
}

const ICONS = {
  hospital: (
    <>
      <path d="M4 21V6a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v15" />
      <path d="M14 11h5a1 1 0 0 1 1 1v9" />
      <path d="M2 21h20" />
      <path d="M9 8v4M7 10h4" />
    </>
  ),
  salon: (
    <>
      <circle cx="6" cy="6" r="3" />
      <circle cx="6" cy="18" r="3" />
      <path d="M20 4 8.1 15.9M14.5 14.5 20 20M8.1 8.1 12 12" />
    </>
  ),
  beauty: (
    <>
      <path d="M12 3l1.8 4.7 4.7 1.8-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8L12 3Z" />
      <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z" />
    </>
  ),
  car: (
    <>
      <path d="M3 13l2-6a2 2 0 0 1 2-1.4h10a2 2 0 0 1 2 1.4l2 6v4a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1v-1H6v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-4Z" />
      <circle cx="7.5" cy="13.5" r="1" />
      <circle cx="16.5" cy="13.5" r="1" />
    </>
  ),
  accountant: (
    <>
      <rect x="5" y="3" width="14" height="18" rx="2" />
      <path d="M8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01" />
    </>
  ),
  law: (
    <>
      <path d="M12 3v18M7 21h10M5 7h14" />
      <path d="M5 7l-3 7a3 3 0 0 0 6 0L5 7Z" />
      <path d="M19 7l-3 7a3 3 0 0 0 6 0l-3-7Z" />
    </>
  ),
  pet: (
    <>
      <circle cx="6" cy="10" r="1.8" />
      <circle cx="10" cy="6" r="1.8" />
      <circle cx="14" cy="6" r="1.8" />
      <circle cx="18" cy="10" r="1.8" />
      <path d="M12 12c-3 0-5 3-5 5 0 1.5 1.5 2 3 2 1 0 1.5-.4 2-.4s1 .4 2 .4c1.5 0 3-.5 3-2 0-2-2-5-5-5Z" />
    </>
  ),
  grid: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </>
  ),
};

/* Icon and subtitle are picked by the original API slug. */
const meta = {
  "beauty-parlour": { icon: "beauty", sub: "Customize your look" },
  "car-wash": { icon: "car", sub: "Shine at your doorstep" },
  "chartered-accountant": { icon: "accountant", sub: "Tax, audit and accounts" },
  hospital: { icon: "hospital", sub: "Find care nearby" },
  law: { icon: "law", sub: "Legal help and advice" },
  "pet-care": { icon: "pet", sub: "Keep your pet happy" },
  saloon: { icon: "salon", sub: "Hair styles for everyone" },
};

const fallbackMeta = { icon: "grid", sub: "Book now" };

const tones = [
  {
    tint: "bg-[#e6edf9]",
    card: "sm:from-[#e6edf9] sm:border-[#d3dff4] sm:hover:border-[#254e91]/40",
    color: "text-[#254e91]",
  },
  {
    tint: "bg-[#def1f7]",
    card: "sm:from-[#def1f7] sm:border-[#c8e6f0] sm:hover:border-[#1f6f9c]/40",
    color: "text-[#1f6f9c]",
  },
  {
    tint: "bg-[#ede6f6]",
    card: "sm:from-[#ede6f6] sm:border-[#ded3ee] sm:hover:border-[#62527f]/40",
    color: "text-[#62527f]",
  },
  {
    tint: "bg-[#e3ecfb]",
    card: "sm:from-[#e3ecfb] sm:border-[#cfdcf3] sm:hover:border-[#2a5aa8]/40",
    color: "text-[#2a5aa8]",
  },
  {
    tint: "bg-[#fcefd6]",
    card: "sm:from-[#fcefd6] sm:border-[#f4e0b8] sm:hover:border-[#a96a12]/40",
    color: "text-[#a96a12]",
  },
];

function Icon({ name, className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {ICONS[name]}
    </svg>
  );
}

export default function Category({ categories = defaultCategories }) {
  const rowRef = useRef(null);

  const drag = useRef({
    active: false,
    startX: 0,
    startLeft: 0,
    moved: false,
  });

  // Mouse drag-to-scroll
  const onPointerDown = (e) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;

    drag.current = {
      active: true,
      startX: e.clientX,
      startLeft: rowRef.current.scrollLeft,
      moved: false,
    };
  };

  const onPointerMove = (e) => {
    const d = drag.current;

    if (!d.active) return;

    const dx = e.clientX - d.startX;

    if (!d.moved && Math.abs(dx) > 5) {
      d.moved = true;
      rowRef.current.style.scrollSnapType = "none";
      rowRef.current.style.cursor = "grabbing";
    }

    if (d.moved) {
      rowRef.current.scrollLeft = d.startLeft - dx;
    }
  };

  const endDrag = () => {
    const d = drag.current;

    if (!d.active) return;

    d.active = false;
    rowRef.current.style.scrollSnapType = "";
    rowRef.current.style.cursor = "";

    setTimeout(() => {
      d.moved = false;
    }, 0);
  };

  const onClickCapture = (e) => {
    if (drag.current.moved) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  return (
    <section
      aria-labelledby="categories-heading"
      className="w-full bg-white py-5 sm:py-8"
    >
      <div className="mx-auto w-full max-w-[1628px] px-6 sm:px-6 lg:px-20">
        <h2
          id="categories-heading"
          className="mb-3 text-lg font-bold tracking-tight text-slate-900 sm:mb-5 sm:text-2xl"
        >
          What are you looking for?
        </h2>

        <ul
          ref={rowRef}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onPointerLeave={endDrag}
          onClickCapture={onClickCapture}
          className="-mx-6 flex select-none snap-x gap-4 overflow-x-auto px-6 pb-3 pt-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:cursor-grab sm:gap-3 md:gap-4 lg:-mx-2 lg:px-2"
        >
          {categories.map((c, i) => {
            const tone = tones[i % tones.length];
            const { icon, sub } = meta[c.slug] ?? fallbackMeta;

            return (
              <li
                key={c.category_id}
                className="w-[76px] shrink-0 snap-start sm:w-auto sm:min-w-[180px] sm:max-w-[260px] sm:flex-1"
              >
                <Link
                  draggable={false}
                  href={`/category/${getCategoryUrlSlug(c)}-${c.category_id}`}
                  data-category-id={c.category_id}
                  className={`group relative flex h-full flex-col items-center gap-2 text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#134a8e]/40 sm:min-h-[148px] sm:items-stretch sm:justify-between sm:overflow-hidden sm:rounded-md sm:border sm:bg-gradient-to-br sm:to-white sm:p-5 sm:text-left sm:transition sm:duration-300 sm:hover:-translate-y-1 sm:hover:shadow-lg motion-reduce:sm:hover:translate-y-0 ${tone.card}`}
                >
                  <Icon
                    name={icon}
                    className={`pointer-events-none absolute -bottom-4 -right-4 hidden h-28 w-28 rotate-[-12deg] opacity-[0.08] transition-transform duration-500 group-hover:scale-110 motion-reduce:transition-none sm:block ${tone.color}`}
                  />

                  <span
                    className={`relative flex h-16 w-16 items-center justify-center rounded-lg transition group-active:scale-95 sm:h-12 sm:w-12 sm:bg-white sm:shadow-sm ${tone.tint} ${tone.color}`}
                  >
                    <Icon name={icon} className="h-7 w-7 sm:h-6 sm:w-6" />
                  </span>

                  <span className="relative block min-w-0 sm:mt-4">
                    <span className="line-clamp-2 block break-words text-[12px] font-medium capitalize leading-tight text-slate-800 sm:text-base sm:font-bold sm:text-slate-900">
                      {c.name}
                    </span>

                    <span className="mt-0.5 hidden text-[12px] leading-snug text-slate-600 sm:block">
                      {sub}
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}