import Link from "next/link";

const columns = [
  {
    title: "Categories",
    links: [
      { label: "Beauty Parlour", href: "/category/beauty-parlour" },
      { label: "Car Wash", href: "/category/car-wash" },
      { label: "CA", href: "/category/chartered-accountant" },
      { label: "Hospital", href: "/category/hospital" },
      { label: "Law", href: "/category/law" },
      { label: "Pet Care", href: "/category/pet-care" },
      { label: "Saloon", href: "/category/saloon" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About us", href: "/about" },
      { label: "Careers", href: "/careers" },
      { label: "Blog", href: "/blog" },
      { label: "Contact us", href: "/contact" },
    ],
  },
  {
    title: "For business",
    links: [
      { label: "List your business", href: "/business/register" },
      { label: "Partner login", href: "/business/login" },
      { label: "Pricing", href: "/pricing" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Help centre", href: "/help" },
      { label: "Terms of use", href: "/terms" },
      { label: "Privacy policy", href: "/privacy" },
      { label: "Refund policy", href: "/refund-policy" },
    ],
  },
];

const socials = [
  {
    label: "Instagram",
    href: "https://instagram.com",
    icon: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <path d="M17.5 6.5h.01" />
      </>
    ),
  },
  {
    label: "Facebook",
    href: "https://facebook.com",
    icon: <path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8a1 1 0 0 1 1-1Z" />,
  },
  {
    label: "X",
    href: "https://x.com",
    icon: <path d="M4 4l16 16M20 4 4 20" />,
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com",
    icon: (
      <>
        <path d="M7 10v8M7 6.5v.01M11 18v-8M11 13a3 3 0 0 1 6 0v5" />
        <rect x="3" y="3" width="18" height="18" rx="3" />
      </>
    ),
  },
];

function SmallIcon({ children }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-[18px] w-[18px]"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="relative mt-8 w-full overflow-hidden bg-gradient-to-br from-[#12427f] to-[#0a2a54] text-white sm:mt-12">
      {/* Soft decorative light */}
      <div className="pointer-events-none absolute -right-24 -top-32 h-80 w-80 rounded-full bg-white/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 left-1/4 h-64 w-64 rounded-full bg-[#5485d1]/20 blur-3xl" />

      <div className="relative mx-auto w-full max-w-[1628px] px-6 pb-6 pt-10 sm:pt-14 lg:px-20">
        <div className="grid grid-cols-2 gap-x-6 gap-y-9 sm:grid-cols-3 lg:grid-cols-[1.5fr_1fr_1fr_1fr_1fr] lg:gap-x-10">
          {/* Brand */}
          <div className="col-span-2 sm:col-span-3 lg:col-span-1">
            <Link href="/" className="inline-block text-[28px] font-extrabold leading-none tracking-tight">
              Book<span className="text-[#9fbcea]">I</span>t
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/70">
              Book trusted doctors, salons, car wash and more near you, in a few taps.
            </p>

            <ul className="mt-5 flex gap-2.5">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="flex h-9 w-9 items-center justify-center rounded-md bg-white/10 text-white/80 transition hover:bg-white hover:text-[#134a8e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                  >
                    <SmallIcon>{s.icon}</SmallIcon>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Link columns */}
          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="text-sm font-semibold text-white">{col.title}</h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-sm text-white/70 transition hover:text-white focus-visible:outline-none focus-visible:underline"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col gap-3 border-t border-white/15 pt-5 text-[13px] text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} BookIt. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            <SmallIcon>
              <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z" />
              <circle cx="12" cy="9.5" r="2.5" />
            </SmallIcon>
            Hyderabad, Telangana
          </p>
        </div>
      </div>
    </footer>
  );
}