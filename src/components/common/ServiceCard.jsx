"use client";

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

// Static card data
const staticServices = [
  {
    id: 1,
    name: "Nova Healthcare Private Limited",
    serviceName: "General Physician",
    type: "Hospital",
    area: "Ameerpet, Hyderabad",
    rating: 4.8,
    reviews: 120,
    price: 500,
    oldPrice: 700,
    duration: 60,
    status: "Available for booking",
    open: true,
    image: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=600",
    serviceId: "general-physician",
  },
  {
    id: 2,
    name: "Elite Medicare Hospital",
    serviceName: "Specialist Consultation",
    type: "Hospital",
    area: "Madhura Nagar, Hyderabad",
    rating: 4.6,
    reviews: 95,
    price: 800,
    oldPrice: 1000,
    duration: 45,
    status: "Available for booking",
    open: true,
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=600",
    serviceId: "specialist-consultation",
  },
  {
    id: 3,
    name: "City Care Hospital",
    serviceName: "Health Checkup",
    type: "Hospital",
    area: "SR Nagar, Hyderabad",
    rating: 4.5,
    reviews: 80,
    price: 1000,
    oldPrice: 1200,
    duration: 60,
    status: "Available for booking",
    open: true,
    image: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=600",
    serviceId: "health-checkup",
  },
  {
    id: 4,
    name: "Urban Car Wash",
    serviceName: "Premium Car Wash",
    type: "Car Wash",
    area: "Balkampet, Hyderabad",
    rating: 4.7,
    reviews: 110,
    price: 499,
    oldPrice: 699,
    duration: 45,
    status: "Available for booking",
    open: true,
    image: "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?w=600",
    serviceId: "premium-car-wash",
  },
  {
    id: 5,
    name: "Premium Auto Spa",
    serviceName: "Interior Cleaning",
    type: "Car Wash",
    area: "Ameerpet, Hyderabad",
    rating: 4.4,
    reviews: 65,
    price: 799,
    oldPrice: 999,
    duration: 60,
    status: "Available for booking",
    open: true,
    image: "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?w=600",
    serviceId: "interior-cleaning",
  },
  {
    id: 6,
    name: "Beauty Studio",
    serviceName: "Facial Treatment",
    type: "Beauty Parlour",
    area: "Kukatpally, Hyderabad",
    rating: 4.8,
    reviews: 150,
    price: 599,
    oldPrice: 799,
    duration: 45,
    status: "Available for booking",
    open: true,
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600",
    serviceId: "facial-treatment",
  },
  {
    id: 7,
    name: "Style Salon",
    serviceName: "Hair Styling",
    type: "Salon",
    area: "Madhapur, Hyderabad",
    rating: 4.5,
    reviews: 90,
    price: 399,
    oldPrice: 599,
    duration: 30,
    status: "Available for booking",
    open: true,
    image: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=600",
    serviceId: "hair-styling",
  },
  {
    id: 8,
    name: "Pet Care Center",
    serviceName: "Pet Grooming",
    type: "Pet Care",
    area: "Miyapur, Hyderabad",
    rating: 4.6,
    reviews: 75,
    price: 699,
    oldPrice: 899,
    duration: 60,
    status: "Available for booking",
    open: true,
    image: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?w=600",
    serviceId: "pet-grooming",
  },
];

// Individual static card
function ServiceItem({ item }) {
  const href = `/service/${item.serviceId}`;

  return (
    <article className="flex h-full flex-col rounded-md border border-white bg-white p-1.5 shadow-[0_2px_10px_-2px_rgba(19,74,142,0.18)] transition duration-300 sm:p-2 sm:hover:-translate-y-1 sm:hover:shadow-[0_14px_28px_-14px_rgba(19,74,142,0.4)]">

      {/* Image */}
      <div className="group relative aspect-square overflow-hidden rounded-sm bg-gradient-to-br from-[#e6edf9] to-[#cfdcf3] sm:aspect-[4/3]">
        <Link
          href={href}
          tabIndex={-1}
          aria-hidden="true"
          className="block h-full w-full"
        >
          <img
            src={item.image}
            alt={item.serviceName}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </Link>

        {/* Book Button */}
        <Link
          href={`${href}/book`}
          className="absolute bottom-2 right-2 rounded-md border border-[#134a8e] bg-white px-3 py-1 text-[12px] font-bold text-[#134a8e] shadow-sm transition hover:bg-[#134a8e] hover:text-white sm:px-4 sm:text-[13px]"
        >
          Book
        </Link>
      </div>

      {/* Details */}
      <div className="flex flex-1 flex-col px-1 pb-0.5 pt-2.5">

        <h3 className="line-clamp-2 min-h-[2.5em] text-[13px] font-semibold leading-tight text-slate-900 sm:text-[15px]">
          <Link href={href} className="hover:text-[#134a8e]">
            {item.name}
          </Link>
        </h3>

        <p className="mt-1 line-clamp-1 text-[12px] text-slate-500">
          {item.serviceName}
        </p>

        {/* Rating */}
        <div className="mt-1.5 flex items-center justify-between gap-2 text-[12px]">
          <span className="flex items-center gap-1 font-bold text-slate-800">
            <StarIcon />
            {item.rating.toFixed(1)}
            <span className="font-normal text-slate-500">
              ({item.reviews})
            </span>
          </span>

          <span className="shrink-0 text-slate-500">
            {item.area}
          </span>
        </div>

        {/* Availability */}
        <p className="mt-1.5 flex items-center gap-1.5 text-[11px] font-medium text-emerald-600">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          {item.status}
        </p>

        {/* Price */}
        <div className="mt-auto flex items-center justify-between gap-2 pt-2.5">
          <div className="flex items-center gap-2">
            <span className="rounded bg-[#134a8e] px-2 py-0.5 text-[12px] font-bold text-white sm:text-[13px]">
              ₹{item.price.toLocaleString("en-IN")}
            </span>

            <span className="text-[12px] text-slate-400 line-through">
              ₹{item.oldPrice.toLocaleString("en-IN")}
            </span>
          </div>

          <span className="shrink-0 text-[10px] text-slate-400">
            {item.duration} min
          </span>
        </div>
      </div>
    </article>
  );
}

// Main component
export default function ServiceCard({
  title,
  button,
  buttonLink = "/services",
}) {
  if (!staticServices.length) return null;

  return (
    <section className="w-full bg-white py-5 sm:py-8">
      <div className="mx-auto w-full max-w-[1628px] px-4 sm:px-6 lg:px-20">

        {/* Optional Title and Button */}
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

        {/* Existing Cards UI - unchanged */}
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
          {staticServices.map((item) => (
            <li key={item.id}>
              <ServiceItem item={item} />
            </li>
          ))}
        </ul>

      </div>
    </section>
  );
}