import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  CalendarX2,
  CreditCard,
  FileText,
  Headset,
  ReceiptText,
  ShieldCheck,
} from "lucide-react";

const policies = [
  { name: "Privacy Policy", href: "/privacy-policy", icon: ShieldCheck },
  { name: "Cancellation Policy", href: "/cancellation-policy", icon: CalendarX2 },
  { name: "Refund Policy", href: "/refund-policy", icon: ReceiptText },
  { name: "Payment Policy", href: "/payment-policy", icon: CreditCard },
];

export default function PolicyLayout({ title, description, children }) {
  const current = policies.find((policy) => policy.name === title);
  const HeroIcon = current?.icon || FileText;

  return (
    <main className="min-h-screen bg-[#F8FAFC]">
      
      {/* Mobile / tablet policy switcher */}
      <div className="border-b border-slate-200 bg-white lg:hidden">
        <nav
          aria-label="Policies"
          className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-5 py-3 sm:px-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {policies.map((policy) => {
            const active = policy.name === title;
            const Icon = policy.icon;

            return (
              <Link
                key={policy.href}
                href={policy.href}
                aria-current={active ? "page" : undefined}
                className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition ${
                  active
                    ? "border-blue-600 bg-blue-600 text-white shadow-sm"
                    : "border-slate-200 bg-white text-slate-600 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                }`}
              >
                <Icon size={15} />
                {policy.name}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Content */}
      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-10 sm:px-8 lg:grid-cols-[280px_1fr] lg:py-14">
        {/* Desktop sidebar */}
        <aside className="hidden h-fit space-y-4 lg:sticky lg:top-8 lg:block">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="mb-4 text-xs font-bold uppercase tracking-wider text-slate-400">
              Our Policies
            </h2>

            <nav aria-label="Policies" className="space-y-1.5">
              {policies.map((policy) => {
                const active = policy.name === title;
                const Icon = policy.icon;

                return (
                  <Link
                    key={policy.href}
                    href={policy.href}
                    aria-current={active ? "page" : undefined}
                    className={`group flex items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-medium transition ${
                      active
                        ? "bg-blue-50 text-blue-700 ring-1 ring-blue-100"
                        : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                    }`}
                  >
                    <span
                      className={`flex h-8 w-8 items-center justify-center rounded-lg transition ${
                        active
                          ? "bg-blue-600 text-white"
                          : "bg-slate-100 text-slate-500 group-hover:bg-white group-hover:text-blue-600"
                      }`}
                    >
                      <Icon size={16} />
                    </span>
                    {policy.name}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-white p-5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-white">
              <Headset size={18} />
            </div>

            <h3 className="mt-3 text-sm font-semibold text-slate-900">
              Questions about a policy?
            </h3>

            <p className="mt-1.5 text-xs leading-5 text-slate-500">
              Our support team is happy to help with bookings, payments,
              cancellations and refunds.
            </p>

            <Link
              href="/contact"
              className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 transition hover:text-blue-700"
            >
              Contact Support
              <ArrowRight size={15} />
            </Link>
          </div>
        </aside>

        {/* Policy content */}
        <article className="min-w-0 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
          <div className="divide-y divide-slate-100 [&>section]:py-8 [&>section:first-child]:pt-0 [&>section:last-child]:pb-0">
            {children}
          </div>

          <div className="mt-12 rounded-xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="font-semibold text-slate-900">Need help?</h3>

                <p className="mt-1.5 text-sm leading-6 text-slate-500">
                  For questions about appointments, payments, cancellations
                  or refunds, contact Slotly customer support.
                </p>
              </div>

              <Link
                href="/contact"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
              >
                Contact Support
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          <p className="mt-6 text-center text-xs leading-5 text-slate-400">
            Slotly is operated by Ameya IT Solutions Pvt Ltd.
          </p>
        </article>
      </section>
    </main>
  );
}

export function PolicySection({ title, children }) {
  // "1. Introduction" -> number "1", heading "Introduction"
  const match = /^(\d+)\.\s*(.*)$/.exec(title);
  const number = match ? match[1] : null;
  const heading = match ? match[2] : title;
  const id = heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

  return (
    <section id={id} className="scroll-mt-24">
      <div className="flex items-center gap-3.5">
        {number && (
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-sm font-bold text-blue-600">
            {number}
          </span>
        )}

        <h2 className="text-lg font-bold text-slate-900 sm:text-xl">
          {heading}
        </h2>
      </div>

      <div
        className={`mt-4 space-y-3 text-sm leading-7 text-slate-600 sm:text-base [&_strong]:font-semibold [&_strong]:text-slate-900 ${
          number ? "sm:pl-[46px]" : ""
        }`}
      >
        {children}
      </div>
    </section>
  );
}

export function PolicyList({ items, ordered = false }) {
  const Tag = ordered ? "ol" : "ul";

  return (
    <Tag
      className={`space-y-2.5 pl-5 marker:text-blue-500 ${
        ordered ? "list-decimal marker:font-semibold" : "list-disc"
      }`}
    >
      {items.map((item, index) => (
        <li key={index} className="pl-1">
          {item}
        </li>
      ))}
    </Tag>
  );
}