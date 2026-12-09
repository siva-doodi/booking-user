"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

/* ---------------------------------- Data ---------------------------------- */

const business = {
  name: "Glow & Co. Salon",
  area: "Banjara Hills, Hyderabad",
  rating: 4.6,
  reviews: 913,
  // Add as many photos as you like. First one is the big hero image on desktop.
  gallery: [
    "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1400&q=80",
    "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=1400&q=80",
    "https://images.unsplash.com/photo-1562322140-8baeececf3df?w=1400&q=80",
    "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=1400&q=80",
    "https://images.unsplash.com/photo-1600948836101-f9ffda59d250?w=1400&q=80",
    "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=1400&q=80",
  ],
};

const services = [
  { id: "haircut", name: "Haircut", desc: "Wash, cut and styling", duration: 30, price: 299, image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?w=600&q=80" },
  { id: "beard", name: "Beard trim", desc: "Shape, trim and finish", duration: 20, price: 149, image: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=600&q=80" },
  { id: "spa", name: "Hair spa", desc: "Deep conditioning and massage", duration: 60, price: 799, image: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=600&q=80" },
  { id: "facial", name: "Facial", desc: "Cleanse, scrub and glow mask", duration: 60, price: 999, image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&q=80" },
  { id: "colour", name: "Hair colour", desc: "Global colour with ammonia-free dye", duration: 90, price: 1499, image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&q=80" },
];

const providers = [
  { id: "any", name: "Any available", role: "We will assign the first free expert" },
  { id: "ravi", name: "Ravi Kumar", role: "Senior stylist", rating: 4.8, exp: "8 yrs" },
  { id: "priya", name: "Priya Sharma", role: "Stylist and colourist", rating: 4.9, exp: "6 yrs" },
  { id: "anil", name: "Anil Reddy", role: "Stylist", rating: 4.6, exp: "4 yrs" },
];

const slotGroups = [
  { label: "Morning", times: ["09:00", "09:30", "10:00", "10:30", "11:00", "11:30"] },
  { label: "Afternoon", times: ["12:00", "12:30", "13:00", "14:00", "14:30", "15:00", "15:30"] },
  { label: "Evening", times: ["16:00", "16:30", "17:00", "17:30", "18:00", "18:30", "19:00"] },
];

const steps = ["Service", "Provider", "Date & time", "Your details", "Review"];

const avatarTones = [
  "bg-[#e6edf9] text-[#254e91]",
  "bg-[#ede6f6] text-[#62527f]",
  "bg-[#def1f7] text-[#1f6f9c]",
  "bg-[#fcefd6] text-[#a96a12]",
];

/* --------------------------------- Helpers -------------------------------- */

const money = (n) => `₹${n.toLocaleString("en-IN")}`;
const pad = (n) => String(n).padStart(2, "0");
const toISO = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

const fmt12 = (t) => {
  const [h, m] = t.split(":").map(Number);
  return `${h % 12 || 12}:${pad(m)} ${h >= 12 ? "PM" : "AM"}`;
};

const initials = (name) =>
  name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("");

// Demo only: pretends some slots are already taken. Replace with your API data.
function isSlotTaken(iso, time, providerId) {
  const key = `${iso}${time}${providerId}`;
  let sum = 0;
  for (let i = 0; i < key.length; i++) sum += key.charCodeAt(i);
  return sum % 5 === 0;
}

function isPastSlot(date, time) {
  const now = new Date();
  if (toISO(date) !== toISO(now)) return false;
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m <= now.getHours() * 60 + now.getMinutes();
}

/* ---------------------------------- Icons --------------------------------- */

function Svg({ children, className = "h-5 w-5", strokeWidth = 1.8 }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

const CheckIcon = ({ className = "h-3.5 w-3.5" }) => (
  <Svg className={className} strokeWidth={3}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </Svg>
);

const ClockIcon = ({ className = "h-3.5 w-3.5" }) => (
  <Svg className={className}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </Svg>
);

const ChevronLeft = ({ className = "h-4 w-4" }) => (
  <Svg className={className} strokeWidth={2}>
    <path d="m15 6-6 6 6 6" />
  </Svg>
);

const ChevronRight = ({ className = "h-4 w-4" }) => (
  <Svg className={className} strokeWidth={2}>
    <path d="m9 6 6 6-6 6" />
  </Svg>
);

const CloseIcon = ({ className = "h-5 w-5" }) => (
  <Svg className={className} strokeWidth={2}>
    <path d="M6 6l12 12M18 6 6 18" />
  </Svg>
);

const GridIcon = ({ className = "h-4 w-4" }) => (
  <Svg className={className}>
    <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" />
    <rect x="13.5" y="3.5" width="7" height="7" rx="1.5" />
    <rect x="3.5" y="13.5" width="7" height="7" rx="1.5" />
    <rect x="13.5" y="13.5" width="7" height="7" rx="1.5" />
  </Svg>
);

const UsersIcon = () => (
  <Svg className="h-5 w-5">
    <circle cx="9" cy="8" r="3.5" />
    <path d="M2.5 20a6.5 6.5 0 0 1 13 0" />
    <circle cx="17" cy="9" r="2.5" />
    <path d="M17 14a5 5 0 0 1 4.5 5" />
  </Svg>
);

function StarIcon({ className = "h-3.5 w-3.5 text-amber-500" }) {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" className={className} aria-hidden="true">
      <path d="M10 1.5l2.6 5.5 6 .8-4.4 4.2 1.1 6L10 15.1 4.7 18l1.1-6L1.4 7.8l6-.8L10 1.5Z" />
    </svg>
  );
}

/* ------------------------------ Small components --------------------------- */

function Photo({ src, alt = "", className = "", imgClassName = "" }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className={`relative overflow-hidden bg-gradient-to-br from-[#e6edf9] to-[#cfdcf3] ${className}`}>
      {src && !failed && (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setFailed(true)}
          className={`absolute inset-0 h-full w-full object-cover ${imgClassName}`}
        />
      )}
    </div>
  );
}

/* ---- Photo hero: swipe carousel on mobile, mosaic grid on desktop ---- */

function PhotoHero({ images, name, onOpen }) {
  const ref = useRef(null);
  const [index, setIndex] = useState(0);

  const onScroll = () => {
    const el = ref.current;
    if (el) setIndex(Math.round(el.scrollLeft / el.clientWidth));
  };

  return (
    <div>
      {/* Mobile: full-width swipe carousel */}
      <div className="relative md:hidden">
        <div
          ref={ref}
          onScroll={onScroll}
          className="flex snap-x snap-mandatory overflow-x-auto rounded-xl [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => onOpen(i)}
              aria-label={`Open photo ${i + 1} of ${images.length}`}
              className="aspect-[4/3] w-full shrink-0 snap-center cursor-pointer"
            >
              <Photo src={src} alt={`${name} photo ${i + 1}`} className="h-full w-full" />
            </button>
          ))}
        </div>

        <span className="pointer-events-none absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-black/60 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur">
          <GridIcon className="h-3.5 w-3.5" /> {index + 1}/{images.length}
        </span>

        <div className="pointer-events-none absolute inset-x-0 bottom-3 flex justify-center gap-1.5">
          {images.map((src, i) => (
            <span
              key={src}
              className={`h-1.5 rounded-full transition-all ${i === index ? "w-5 bg-white" : "w-1.5 bg-white/60"}`}
            />
          ))}
        </div>
      </div>

      {/* Desktop: 1 big + 4 small mosaic */}
      <div className="relative hidden md:block">
      <div className="grid h-[320px] grid-cols-4 grid-rows-2 gap-2 overflow-hidden rounded-xl lg:h-[380px]">
        {images.slice(0, 5).map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => onOpen(i)}
            aria-label={`Open photo ${i + 1} of ${images.length}`}
            className={`group relative cursor-pointer overflow-hidden ${i === 0 ? "col-span-2 row-span-2" : ""}`}
          >
            <Photo
              src={src}
              alt={`${name} photo ${i + 1}`}
              className="h-full w-full"
              imgClassName="transition duration-500 group-hover:scale-105"
            />
            <span className="absolute inset-0 bg-black/0 transition group-hover:bg-black/10" />
          </button>
        ))}
      </div>

        <button
          type="button"
          onClick={() => onOpen(0)}
          className="absolute bottom-3 right-3 flex cursor-pointer items-center gap-2 rounded-md bg-white px-3.5 py-2 text-sm font-semibold text-slate-800 shadow-md ring-1 ring-black/5 transition hover:bg-slate-50"
        >
          <GridIcon /> View all {images.length} photos
        </button>
      </div>
    </div>
  );
}

/* ---- Fullscreen lightbox ---- */

function Lightbox({ images, index, onClose, onChange, name }) {
  const touchX = useRef(null);
  const thumbsRef = useRef(null);

  const go = useCallback(
    (dir) => onChange((i) => (i + dir + images.length) % images.length),
    [images.length, onChange]
  );

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [go, onClose]);

  useEffect(() => {
    const el = thumbsRef.current?.children[index];
    el?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }, [index]);

  const onTouchEnd = (e) => {
    if (touchX.current == null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
    touchX.current = null;
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${name} photos`}
      className="fixed inset-0 z-50 flex flex-col bg-black/95"
    >
      {/* Top bar */}
      <div className="flex items-center justify-between px-4 py-3 text-white">
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold">{name}</p>
          <p className="text-xs text-white/70">
            {index + 1} of {images.length}
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close photos"
          className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/10 transition hover:bg-white/20"
        >
          <CloseIcon />
        </button>
      </div>

      {/* Main image */}
      <div
        className="relative flex min-h-0 flex-1 items-center justify-center px-2 sm:px-16"
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={onTouchEnd}
        onClick={(e) => e.target === e.currentTarget && onClose()}
      >
        <img
          key={images[index]}
          src={images[index]}
          alt={`${name} photo ${index + 1}`}
          className="max-h-full max-w-full select-none rounded-md object-contain"
          draggable={false}
        />

        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Previous photo"
          className="absolute left-3 top-1/2 hidden h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/30 sm:flex"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Next photo"
          className="absolute right-3 top-1/2 hidden h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/30 sm:flex"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* Thumbnails */}
      <div
        ref={thumbsRef}
        className="flex gap-2 overflow-x-auto px-4 py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:justify-center"
      >
        {images.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => onChange(i)}
            aria-label={`Show photo ${i + 1}`}
            aria-current={i === index}
            className={`h-14 w-20 shrink-0 cursor-pointer overflow-hidden rounded-md transition sm:h-16 sm:w-24 ${
              i === index ? "opacity-100 ring-2 ring-white" : "opacity-50 hover:opacity-80"
            }`}
          >
            <Photo src={src} className="h-full w-full" />
          </button>
        ))}
      </div>
    </div>
  );
}

function RadioDot({ selected }) {
  return (
    <span
      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 text-white transition ${
        selected ? "border-[#134a8e] bg-[#134a8e]" : "border-slate-300 bg-white"
      }`}
    >
      {selected && <CheckIcon className="h-3 w-3" />}
    </span>
  );
}

function OptionCard({ selected, onClick, children }) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={onClick}
      className={`flex w-full cursor-pointer items-center gap-3 rounded-md border p-3 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#134a8e]/40 sm:p-3.5 ${
        selected
          ? "border-[#134a8e] bg-[#f3f7fd] ring-1 ring-[#134a8e]"
          : "border-[#d5d5d5] bg-white hover:border-[#134a8e]/50"
      }`}
    >
      {children}
      <RadioDot selected={selected} />
    </button>
  );
}

function Field({ label, error, optional, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 flex items-center justify-between text-sm font-semibold text-slate-800">
        {label}
        {optional && <span className="text-xs font-normal text-slate-400">Optional</span>}
      </span>
      {children}
      {error && <span className="mt-1 block text-xs font-medium text-rose-600">{error}</span>}
    </label>
  );
}

const inputClass = (error) =>
  `h-11 w-full rounded-md border bg-white px-3 text-base text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
    error ? "border-rose-400 focus:ring-rose-200" : "border-[#d5d5d5] focus:border-[#134a8e] focus:ring-[#134a8e]/30"
  }`;

function SummaryRow({ label, value, muted }) {
  return (
    <div className="flex items-start justify-between gap-4 py-2.5 text-sm">
      <span className="text-slate-500">{label}</span>
      <span className={`text-right font-semibold ${muted ? "font-medium text-slate-400" : "text-slate-900"}`}>
        {value}
      </span>
    </div>
  );
}

/* ---------------------------------- Page ---------------------------------- */

export default function BookingPage() {
  const topRef = useRef(null);

  const [step, setStep] = useState(0);
  const [serviceId, setServiceId] = useState(null);
  const [providerId, setProviderId] = useState("any");
  const [days, setDays] = useState([]);
  const [date, setDate] = useState(null); // Date object
  const [slot, setSlot] = useState(null);
  const [form, setForm] = useState({ name: "", phone: "", email: "", notes: "" });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [bookingId, setBookingId] = useState(null);
  const [lightbox, setLightbox] = useState(null); // null or photo index

  useEffect(() => {
    const start = new Date();
    start.setHours(0, 0, 0, 0);
    setDays(
      Array.from({ length: 14 }, (_, i) => {
        const d = new Date(start);
        d.setDate(start.getDate() + i);
        return d;
      })
    );
  }, []);

  const service = services.find((s) => s.id === serviceId);
  const provider = providers.find((p) => p.id === providerId);
  const total = service ? service.price : 0;

  const scrollTop = () => topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  const goTo = (i) => {
    setStep(i);
    scrollTop();
  };

  const validate = () => {
    const e = {};
    if (form.name.trim().length < 2) e.name = "Enter your full name";
    if (!/^[6-9]\d{9}$/.test(form.phone.replace(/\s/g, ""))) e.phone = "Enter a valid 10-digit mobile number";
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Enter a valid email address";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const canContinue = step === 0 ? !!service : step === 2 ? !!date && !!slot : true;

  const next = () => {
    if (!canContinue || submitting) return;
    if (step === 3 && !validate()) return;
    if (step === 4) {
      setSubmitting(true);
      // TODO: call your booking API here, then set the real booking id
      setTimeout(() => {
        setBookingId(`BK${Math.floor(100000 + Math.random() * 900000)}`);
        setSubmitting(false);
        scrollTop();
      }, 900);
      return;
    }
    goTo(step + 1);
  };

  const back = () => step > 0 && goTo(step - 1);

  const update = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const dateLong = date
    ? date.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" })
    : null;
  const dateShort = date
    ? date.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" })
    : null;

  /* ------------------------------ Confirmed view ----------------------------- */

  if (bookingId) {
    return (
      <main ref={topRef} className="w-full bg-[#f6f8fc] px-4 py-8 sm:px-6 sm:py-12">
        <div className="mx-auto w-full max-w-xl rounded-md border border-[#DAE2EC] bg-white p-6 text-center sm:p-8">
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
            <CheckIcon className="h-8 w-8" />
          </span>
          <h1 className="mt-4 text-2xl font-bold tracking-tight text-slate-900">Booking confirmed</h1>
          <p className="mt-1 text-sm text-slate-500">
            We have sent the details to your mobile number{form.email ? " and email" : ""}.
          </p>

          <p className="mx-auto mt-5 w-fit rounded-md border border-dashed border-[#134a8e]/50 bg-[#f3f7fd] px-4 py-1.5 text-sm text-slate-600">
            Booking ID <span className="font-bold tracking-wider text-[#134a8e]">{bookingId}</span>
          </p>

          <div className="mt-6 flex items-center gap-3 rounded-md bg-[#f3f7fd] p-3 text-left">
            <Photo src={service.image} alt={service.name} className="h-14 w-14 shrink-0 rounded-md" />
            <div className="min-w-0">
              <p className="truncate font-bold text-slate-900">{service.name}</p>
              <p className="truncate text-[13px] text-slate-500">{business.name}</p>
            </div>
          </div>

          <div className="mt-3 divide-y divide-slate-100 rounded-md border border-[#DAE2EC] px-4 text-left">
            <SummaryRow label="Business" value={business.name} />
            <SummaryRow label="Service" value={service.name} />
            <SummaryRow label="Provider" value={provider.name} />
            <SummaryRow label="Date" value={dateLong} />
            <SummaryRow label="Time" value={fmt12(slot)} />
            <SummaryRow label="Pay at venue" value={money(total)} />
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/bookings"
              className="flex h-11 items-center justify-center rounded-md bg-[#134a8e] px-6 text-sm font-semibold text-white transition hover:bg-[#0f3b72]"
            >
              View my bookings
            </Link>
            <Link
              href="/"
              className="flex h-11 items-center justify-center rounded-md border border-[#134a8e] px-6 text-sm font-semibold text-[#134a8e] transition hover:bg-[#e8eef9]"
            >
              Back to home
            </Link>
          </div>
        </div>
      </main>
    );
  }

  /* ------------------------------- Step content ------------------------------ */

  const stepTitles = [
    ["Choose a service", "Pick what you would like to book."],
    ["Choose a provider", "Select your preferred expert or let us assign one."],
    ["Pick a date and time", "Slots shown are available for your selected provider."],
    ["Your details", "We will use these to confirm your booking."],
    ["Review and confirm", "Check everything before you confirm."],
  ];

  const renderStep = () => {
    if (step === 0) {
      return (
        <div role="radiogroup" aria-label="Service" className="space-y-3">
          {services.map((s) => (
            <OptionCard key={s.id} selected={serviceId === s.id} onClick={() => setServiceId(s.id)}>
              <Photo
                src={s.image}
                alt={s.name}
                className="h-[76px] w-[76px] shrink-0 rounded-lg sm:h-24 sm:w-28"
              />
              <div className="min-w-0 flex-1">
                <p className="font-bold text-slate-900">{s.name}</p>
                <p className="mt-0.5 line-clamp-1 text-[13px] text-slate-500">{s.desc}</p>
                <p className="mt-1 flex items-center gap-1 text-xs font-medium text-slate-500">
                  <ClockIcon /> {s.duration} min
                </p>
                <p className="mt-1 text-base font-bold text-slate-900">{money(s.price)}</p>
              </div>
            </OptionCard>
          ))}
        </div>
      );
    }

    if (step === 1) {
      return (
        <div role="radiogroup" aria-label="Provider" className="grid gap-3 sm:grid-cols-2">
          {providers.map((p, i) => (
            <OptionCard
              key={p.id}
              selected={providerId === p.id}
              onClick={() => {
                setProviderId(p.id);
                setSlot(null);
              }}
            >
              <span
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-md text-sm font-bold ${
                  p.id === "any" ? "bg-[#e8eef9] text-[#134a8e]" : avatarTones[(i - 1) % avatarTones.length]
                }`}
              >
                {p.id === "any" ? <UsersIcon /> : initials(p.name)}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate font-bold text-slate-900">{p.name}</p>
                <p className="line-clamp-1 text-[13px] text-slate-500">{p.role}</p>
                {p.rating && (
                  <p className="mt-1 flex items-center gap-1 text-xs font-semibold text-slate-700">
                    <StarIcon /> {p.rating.toFixed(1)}
                    <span className="font-normal text-slate-500">· {p.exp}</span>
                  </p>
                )}
              </div>
            </OptionCard>
          ))}
        </div>
      );
    }

    if (step === 2) {
      return (
        <div>
          {/* Dates */}
          <p className="mb-2 text-sm font-semibold text-slate-800">Select date</p>
          <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:grid sm:grid-cols-7 sm:overflow-visible sm:px-0">
            {days.map((d, i) => {
              const selected = date && toISO(date) === toISO(d);
              return (
                <button
                  key={toISO(d)}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => {
                    setDate(d);
                    setSlot(null);
                  }}
                  className={`flex w-[68px] shrink-0 cursor-pointer flex-col items-center rounded-md border py-2.5 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#134a8e]/40 sm:w-auto ${
                    selected
                      ? "border-[#134a8e] bg-[#134a8e] text-white"
                      : "border-[#d5d5d5] bg-white text-slate-800 hover:border-[#134a8e]/50"
                  }`}
                >
                  <span className={`text-xs font-medium ${selected ? "text-white/80" : "text-slate-500"}`}>
                    {i === 0 ? "Today" : d.toLocaleDateString("en-IN", { weekday: "short" })}
                  </span>
                  <span className="text-xl font-bold leading-tight">{d.getDate()}</span>
                  <span className={`text-xs ${selected ? "text-white/80" : "text-slate-500"}`}>
                    {d.toLocaleDateString("en-IN", { month: "short" })}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Time slots */}
          <div className="mt-6">
            {!date ? (
              <p className="rounded-md bg-[#f3f7fd] px-4 py-3 text-sm text-slate-600">
                Select a date to see available time slots.
              </p>
            ) : (
              <div className="space-y-5">
                {slotGroups.map((g) => (
                  <div key={g.label}>
                    <p className="mb-2 text-sm font-semibold text-slate-800">{g.label}</p>
                    <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-5">
                      {g.times.map((t) => {
                        const disabled = isPastSlot(date, t) || isSlotTaken(toISO(date), t, providerId);
                        const selected = slot === t;
                        return (
                          <button
                            key={t}
                            type="button"
                            disabled={disabled}
                            aria-pressed={selected}
                            onClick={() => setSlot(t)}
                            className={`h-10 cursor-pointer rounded-md border text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#134a8e]/40 ${
                              selected
                                ? "border-[#134a8e] bg-[#134a8e] text-white"
                                : disabled
                                ? "cursor-not-allowed border-slate-100 bg-slate-50 text-slate-300 line-through"
                                : "border-[#d5d5d5] bg-white text-slate-800 hover:border-[#134a8e]/50"
                            }`}
                          >
                            {fmt12(t)}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      );
    }

    if (step === 3) {
      return (
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <Field label="Full name" error={errors.name}>
              <input
                type="text"
                autoComplete="name"
                value={form.name}
                onChange={update("name")}
                placeholder="Enter your full name"
                className={inputClass(errors.name)}
              />
            </Field>
          </div>

          <Field label="Mobile number" error={errors.phone}>
            <div className="flex">
              <span className="flex h-11 items-center rounded-l-md border border-r-0 border-[#d5d5d5] bg-slate-50 px-3 text-sm font-medium text-slate-600">
                +91
              </span>
              <input
                type="tel"
                inputMode="numeric"
                autoComplete="tel-national"
                maxLength={10}
                value={form.phone}
                onChange={(e) => {
                  setForm((f) => ({ ...f, phone: e.target.value.replace(/\D/g, "") }));
                  if (errors.phone) setErrors((er) => ({ ...er, phone: undefined }));
                }}
                placeholder="10-digit number"
                className={`${inputClass(errors.phone)} rounded-l-none`}
              />
            </div>
          </Field>

          <Field label="Email" optional error={errors.email}>
            <input
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={update("email")}
              placeholder="you@example.com"
              className={inputClass(errors.email)}
            />
          </Field>

          <div className="sm:col-span-2">
            <Field label="Notes for the provider" optional>
              <textarea
                rows={3}
                value={form.notes}
                onChange={update("notes")}
                placeholder="Anything we should know?"
                className="w-full rounded-md border border-[#d5d5d5] bg-white px-3 py-2.5 text-base text-slate-800 placeholder:text-slate-400 focus:border-[#134a8e] focus:outline-none focus:ring-2 focus:ring-[#134a8e]/30"
              />
            </Field>
          </div>
        </div>
      );
    }

    // Review
    const blocks = [
      {
        title: "Service",
        edit: 0,
        image: service.image,
        lines: [`${service.name} (${service.duration} min)`, money(service.price)],
      },
      { title: "Provider", edit: 1, lines: [provider.name, provider.role] },
      { title: "Date and time", edit: 2, lines: [dateLong, fmt12(slot)] },
      {
        title: "Your details",
        edit: 3,
        lines: [form.name, `+91 ${form.phone}`, form.email, form.notes].filter(Boolean),
      },
    ];

    return (
      <div className="space-y-3">
        {blocks.map((b) => (
          <div key={b.title} className="flex items-start justify-between gap-4 rounded-md border border-[#DAE2EC] p-4">
            <div className="flex min-w-0 gap-3">
              {b.image && <Photo src={b.image} className="h-16 w-16 shrink-0 rounded-md" />}
              <div className="min-w-0">
                <p className="text-xs font-semibold text-slate-500">{b.title}</p>
                {b.lines.map((l, i) => (
                  <p
                    key={i}
                    className={`break-words ${i === 0 ? "mt-1 font-bold text-slate-900" : "text-sm text-slate-600"}`}
                  >
                    {l}
                  </p>
                ))}
              </div>
            </div>
            <button
              type="button"
              onClick={() => goTo(b.edit)}
              className="shrink-0 cursor-pointer text-sm font-semibold text-[#134a8e] hover:underline"
            >
              Edit
            </button>
          </div>
        ))}
        <p className="rounded-md bg-[#f3f7fd] px-4 py-3 text-[13px] leading-relaxed text-slate-600">
          You pay <span className="font-semibold text-slate-900">{money(total)}</span> at the venue. Free
          cancellation up to 2 hours before your slot.
        </p>
      </div>
    );
  };

  const continueLabel = step === 4 ? (submitting ? "Confirming..." : "Confirm booking") : "Continue";
  const continueDisabled = !canContinue || submitting;

  const continueBtn = (extra = "") => (
    <button
      type="button"
      onClick={next}
      disabled={continueDisabled}
      className={`h-11 cursor-pointer whitespace-nowrap rounded-md bg-[#134a8e] px-6 text-sm font-semibold text-white transition hover:bg-[#0f3b72] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#134a8e]/40 focus-visible:ring-offset-2 active:scale-95 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:active:scale-100 ${extra}`}
    >
      {continueLabel}
    </button>
  );

  const backBtn = (extra = "") =>
    step > 0 && (
      <button
        type="button"
        onClick={back}
        className={`flex h-11 cursor-pointer items-center justify-center gap-1 rounded-md border border-[#d5d5d5] bg-white px-4 text-sm font-semibold text-slate-700 transition hover:border-[#134a8e] hover:text-[#134a8e] ${extra}`}
      >
        <ChevronLeft /> Back
      </button>
    );

  /* --------------------------------- Layout --------------------------------- */

  return (
    <main ref={topRef} className="w-full scroll-mt-4 bg-[#f6f8fc] pb-28 lg:pb-12">
      <div className="mx-auto w-full max-w-[1628px] px-4 pt-5 sm:px-6 sm:pt-8 lg:px-20">
        <Link href="/" className="inline-flex items-center gap-1 text-sm font-medium text-slate-500 hover:text-[#134a8e]">
          <ChevronLeft /> Back to home
        </Link>

        {/* Photos (like RedBus / AbhiBus) */}
        <div className="mt-3">
          <PhotoHero images={business.gallery} name={business.name} onOpen={setLightbox} />
        </div>

        {/* Business info */}
        <div className="mt-4 flex flex-wrap items-start justify-between gap-x-6 gap-y-2 md:mt-0">
          <div className="min-w-0">
            <h1 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">{business.name}</h1>
            <p className="mt-0.5 text-sm text-slate-500">{business.area}</p>
          </div>
          <p className="flex items-center gap-1.5 rounded-md bg-emerald-600 px-2.5 py-1 text-sm font-bold text-white">
            <StarIcon className="h-3.5 w-3.5 text-white" /> {business.rating}
            <span className="text-xs font-medium text-white/85">
              ({business.reviews.toLocaleString("en-IN")} reviews)
            </span>
          </p>
        </div>

        <h2 className="mt-6 text-lg font-bold tracking-tight text-slate-900 sm:text-xl">Book your appointment</h2>

        <div className="mt-3 grid gap-5 lg:grid-cols-[1fr_360px] lg:items-start lg:gap-6">
          {/* Left column */}
          <div className="min-w-0 space-y-4">
            {/* Stepper */}
            <div className="rounded-md border border-[#DAE2EC] bg-white p-4 sm:px-6 sm:py-5">
              <ol className="hidden items-center sm:flex">
                {steps.map((label, i) => (
                  <li key={label} className={`flex items-center ${i < steps.length - 1 ? "flex-1" : ""}`}>
                    <button
                      type="button"
                      disabled={i > step}
                      onClick={() => goTo(i)}
                      aria-current={i === step ? "step" : undefined}
                      className="flex shrink-0 cursor-pointer items-center gap-2 disabled:cursor-default"
                    >
                      <span
                        className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold transition ${
                          i < step
                            ? "bg-[#134a8e] text-white"
                            : i === step
                            ? "bg-[#134a8e] text-white ring-4 ring-[#134a8e]/15"
                            : "bg-slate-100 text-slate-400"
                        }`}
                      >
                        {i < step ? <CheckIcon /> : i + 1}
                      </span>
                      <span
                        className={`whitespace-nowrap text-sm font-semibold ${
                          i <= step ? "text-slate-900" : "text-slate-400"
                        }`}
                      >
                        {label}
                      </span>
                    </button>
                    {i < steps.length - 1 && (
                      <span className={`mx-3 h-px flex-1 ${i < step ? "bg-[#134a8e]" : "bg-slate-200"}`} />
                    )}
                  </li>
                ))}
              </ol>

              <div className="sm:hidden">
                <p className="text-xs font-semibold text-[#134a8e]">
                  Step {step + 1} of {steps.length}
                </p>
                <p className="text-base font-bold text-slate-900">{steps[step]}</p>
                <div className="mt-2 flex gap-1">
                  {steps.map((s, i) => (
                    <span
                      key={s}
                      className={`h-1 flex-1 rounded-full ${i <= step ? "bg-[#134a8e]" : "bg-slate-200"}`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Step card */}
            <section className="rounded-md border border-[#DAE2EC] bg-white p-4 sm:p-6">
              <h2 className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl">{stepTitles[step][0]}</h2>
              <p className="mb-5 mt-0.5 text-sm text-slate-500">{stepTitles[step][1]}</p>

              {renderStep()}

              {/* Desktop actions */}
              <div className="mt-6 hidden items-center justify-between gap-3 border-t border-slate-100 pt-5 lg:flex">
                <div>{backBtn()}</div>
                {continueBtn("min-w-[160px]")}
              </div>
            </section>
          </div>

          {/* Summary (laptop and up) */}
          <aside className="hidden rounded-md border border-[#DAE2EC] bg-white p-5 lg:sticky lg:top-6 lg:block">
            <h2 className="text-base font-bold text-slate-900">Booking summary</h2>
            <p className="text-[13px] text-slate-500">{business.name}</p>

            {/* Selected service photo (falls back to the salon cover) */}
            <Photo
              key={service ? service.id : "cover"}
              src={service ? service.image : business.gallery[0]}
              alt={service ? service.name : business.name}
              className="mt-3 aspect-[16/9] w-full rounded-md"
            />

            <div className="mt-3 divide-y divide-slate-100 border-t border-slate-100">
              <SummaryRow label="Service" value={service ? service.name : "Not selected"} muted={!service} />
              <SummaryRow label="Provider" value={provider.name} />
              <SummaryRow label="Date" value={dateShort || "Not selected"} muted={!date} />
              <SummaryRow label="Time" value={slot ? fmt12(slot) : "Not selected"} muted={!slot} />
              <SummaryRow label="Duration" value={service ? `${service.duration} min` : "-"} muted={!service} />
            </div>

            <div className="mt-2 flex items-center justify-between border-t border-dashed border-slate-200 pt-4">
              <span className="text-sm font-semibold text-slate-700">Total</span>
              <span className="text-xl font-bold text-[#134a8e]">{money(total)}</span>
            </div>
            <p className="mt-1 text-xs text-slate-500">Pay at the venue after your service.</p>
          </aside>
        </div>
      </div>

      {/* Mobile and tablet action bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#DAE2EC] bg-white px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 shadow-[0_-6px_16px_-10px_rgba(19,74,142,0.35)] lg:hidden">
        <div className="mx-auto flex max-w-3xl items-center gap-3">
          <div className="min-w-0 flex-1 leading-tight">
            <p className="text-[11px] text-slate-500">Total</p>
            <p className="truncate text-lg font-bold text-slate-900">{money(total)}</p>
          </div>
          {backBtn("px-3")}
          {continueBtn()}
        </div>
      </div>

      {/* Fullscreen photo viewer */}
      {lightbox !== null && (
        <Lightbox
          images={business.gallery}
          index={lightbox}
          onChange={setLightbox}
          onClose={() => setLightbox(null)}
          name={business.name}
        />
      )}
    </main>
  );
}