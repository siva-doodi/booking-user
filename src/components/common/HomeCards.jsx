import Link from "next/link";

const services = [
  {
    id: 1,
    name: "Apollo Spectra Hospital",
    type: "Hospital",
    area: "Jubilee Hills",
    distance: "2.1 km",
    rating: 4.7,
    reviews: 1280,
    price: 500,
    oldPrice: 650,
    status: "Available today",
    open: true,
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=600&q=80",
  },
  {
    id: 2,
    name: "Dr. Meera Reddy",
    type: "General physician",
    area: "Madhapur",
    distance: "3.4 km",
    rating: 4.9,
    reviews: 642,
    price: 400,
    oldPrice: 500,
    status: "Next slot 4:30 PM",
    open: true,
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&q=80",
  },
  {
    id: 3,
    name: "Glow & Co. Salon",
    type: "Unisex salon",
    area: "Banjara Hills",
    distance: "1.8 km",
    rating: 4.6,
    reviews: 913,
    price: 299,
    oldPrice: 399,
    status: "Available today",
    open: true,
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&q=80",
  },
  {
    id: 4,
    name: "ShineStop Car Care",
    type: "Car wash",
    area: "Gachibowli",
    distance: "4.6 km",
    rating: 4.5,
    reviews: 377,
    price: 349,
    oldPrice: 449,
    status: "Opens at 9:00 AM",
    open: false,
    image: "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?w=600&q=80",
  },
  {
    id: 5,
    name: "Fit Factory Gym",
    type: "Gym",
    area: "Kondapur",
    distance: "2.9 km",
    rating: 4.4,
    reviews: 521,
    price: 999,
    oldPrice: 1299,
    status: "Open till 10 PM",
    open: true,
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&q=80",
  },
  {
    id: 6,
    name: "Urban Cuts Studio",
    type: "Men's salon",
    area: "Hitech City",
    distance: "3.1 km",
    rating: 4.3,
    reviews: 288,
    price: 199,
    oldPrice: 250,
    status: "Available today",
    open: true,
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&q=80",
  },
  {
    id: 7,
    name: "CareWell Multispeciality",
    type: "Hospital",
    area: "Kukatpally",
    distance: "5.2 km",
    rating: 4.6,
    reviews: 1042,
    price: 450,
    oldPrice: 600,
    status: "Available today",
    open: true,
    image: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=600&q=80",
  },
  {
    id: 8,
    name: "Dr. Arjun Rao",
    type: "Dentist",
    area: "Ameerpet",
    distance: "4.0 km",
    rating: 4.8,
    reviews: 397,
    price: 350,
    oldPrice: 450,
    status: "Next slot 5:00 PM",
    open: true,
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=600&q=80",
  },
];

function StarIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" className="h-3.5 w-3.5 text-amber-500" aria-hidden="true">
      <path d="M10 1.5l2.6 5.5 6 .8-4.4 4.2 1.1 6L10 15.1 4.7 18l1.1-6L1.4 7.8l6-.8L10 1.5Z" />
    </svg>
  );
}

 function ServiceItem({ item }) {
  const href = `/service/${item.id}`;

  return (
    <article className="flex h-full flex-col rounded-md border border-white bg-white p-1.5 shadow-[0_2px_10px_-2px_rgba(19,74,142,0.18)] transition duration-300 sm:p-2 sm:hover:-translate-y-1 sm:hover:shadow-[0_14px_28px_-14px_rgba(19,74,142,0.4)] motion-reduce:transition-none motion-reduce:sm:hover:translate-y-0">
      {/* Image with Book button on the bottom-right */}
      <div className="group relative aspect-square overflow-hidden rounded-sm bg-gradient-to-br from-[#e6edf9] to-[#cfdcf3] sm:aspect-[4/3]">
        <Link href={href} tabIndex={-1} aria-hidden="true" className="block h-full w-full">
          <img
            src={item.image}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
          />
        </Link>

        <Link
          href={`${href}/book`}
          aria-label={`Book ${item.name}`}
          className="absolute bottom-2 right-2 rounded-md border border-[#134a8e] bg-white px-3 py-1 text-[12px] font-bold text-[#134a8e] shadow-sm transition hover:bg-[#134a8e] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#134a8e]/50 active:scale-95 sm:px-4 sm:text-[13px]"
        >
          Book
        </Link>
      </div>

      {/* Details */}
      <div className="flex flex-1 flex-col px-1 pb-0.5 pt-2.5">
        <h3 className="line-clamp-2 min-h-[2.5em] text-[13px] font-semibold leading-tight text-slate-900 sm:text-[15px]">
          <Link href={href} className="hover:text-[#134a8e] focus-visible:outline-none focus-visible:underline">
            {item.name}
          </Link>
        </h3>

        <p className="mt-1 line-clamp-1 text-[12px] text-slate-500">
          {item.type}, {item.area}
        </p>

        <div className="mt-1.5 flex items-center justify-between gap-2 text-[12px]">
          <span className="flex items-center gap-1 font-bold text-slate-800">
            <StarIcon />
            {item.rating.toFixed(1)}
            <span className="hidden font-normal text-slate-500 min-[400px]:inline">
              ({item.reviews.toLocaleString("en-IN")})
            </span>
          </span>
          <span className="shrink-0 text-slate-500">{item.distance}</span>
        </div>

        <p className={`mt-1.5 flex items-center gap-1.5 text-[11px] font-medium ${item.open ? "text-emerald-600" : "text-slate-500"}`}>
          <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${item.open ? "bg-emerald-500" : "bg-slate-300"}`} />
          <span className="truncate">{item.status}</span>
        </p>

        <div className="mt-auto flex items-center gap-2 pt-2.5">
          <span className="rounded bg-[#134a8e] px-2 py-0.5 text-[12px] font-bold text-white sm:text-[13px]">
            ₹{item.price}
          </span>
          <span className="text-[12px] text-slate-400 line-through">₹{item.oldPrice}</span>
        </div>
      </div>
    </article>
  );
}

export default function HomeCards() {
  return (
    <section aria-labelledby="popular-heading" className="w-full bg-white py-5 sm:py-8">
      <div className="mx-auto w-full max-w-[1628px] px-4 sm:px-6 lg:px-20">
        <div className="mb-3 flex items-center justify-between gap-4 sm:mb-5">
          <h2 id="popular-heading" className="text-lg font-bold tracking-tight text-slate-900 sm:text-2xl">
            Popular near you
          </h2>
          <Link href="/search" className="shrink-0 text-sm font-semibold text-[#134a8e] hover:underline">
            See all
          </Link>
        </div>

        {/* Mobile: tinted panel, 2 rows that scroll sideways. sm and up: normal grid. */}
        <div className="rounded-xl bg-[#e9f0fb] p-3 sm:rounded-none bg-white sm:p-0">
          <ul className="-mx-3 grid snap-x snap-mandatory auto-cols-[44%] grid-flow-col grid-rows-2 gap-3 overflow-x-auto px-3 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden min-[480px]:auto-cols-[34%] sm:mx-0 sm:auto-cols-auto sm:grid-flow-row sm:grid-rows-none sm:grid-cols-3 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4 lg:gap-5">
            {services.map((item) => (
              <li key={item.id} className="snap-start">
                <ServiceItem item={item} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}