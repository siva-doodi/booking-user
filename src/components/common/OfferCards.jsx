
"use client";

const offers = [
  {
    tag: "Special offer",
    title: "Flat 20% off on your first car wash",
    code: "SHINE20",
    button: "Book now",
    gradient: "from-[#1f4585] via-[#2a5aa8] to-[#5485d1]",
    glow: "shadow-[0_14px_30px_-14px_rgba(37,78,145,0.7)]",
    accent: "text-[#254e91]",
    image:
      "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?w=600&q=85",
  },
  {
    tag: "Healthcare offer",
    title: "Family health checkup",
    note: "Top doctors, limited slots",
    button: "Explore now",
    gradient: "from-[#1c5f99] via-[#2a7bb5] to-[#55b7d0]",
    glow: "shadow-[0_14px_30px_-14px_rgba(35,111,173,0.7)]",
    accent: "text-[#236fad]",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&q=85",
  },
  {
    tag: "Salon special",
    title: "Haircut + spa from ₹999",
    code: "GLOW",
    button: "Book appointment",
    gradient: "from-[#51426e] via-[#7a5f9c] to-[#a77ac2]",
    glow: "shadow-[0_14px_30px_-14px_rgba(98,82,127,0.7)]",
    accent: "text-[#62527f]",
    image:
      "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&q=85",
  },
];

const imageMask = {
  WebkitMaskImage:
    "linear-gradient(to right, transparent 0%, #000 55%)",
  maskImage:
    "linear-gradient(to right, transparent 0%, #000 55%)",
};

export default function OfferCards() {
  return (
    <section className="w-full py-4 sm:py-6">
      <div className="mx-auto w-full max-w-[1628px] px-4 sm:px-6 lg:px-10">
        <div
          className="
            -mx-4 flex snap-x snap-mandatory
            scroll-px-4 gap-3 overflow-x-auto
            px-4 pb-4
            [scrollbar-width:none]
            [&::-webkit-scrollbar]:hidden
            sm:-mx-6 sm:scroll-px-6 sm:gap-4 sm:px-6
            md:mx-0 md:grid md:grid-cols-2
            md:overflow-visible md:px-0 md:pb-0
            xl:grid-cols-3 xl:gap-5
          "
        >
          {offers.map((offer) => (
            <article
              key={offer.title}
              className={`
                group relative flex min-h-[164px]
                min-w-[88%] shrink-0 snap-start
                overflow-hidden rounded-2xl
                bg-gradient-to-br ${offer.gradient}
                ${offer.glow}
                ring-1 ring-inset ring-white/15
                transition duration-300
                min-[480px]:min-w-[72%]
                sm:min-h-[172px] sm:min-w-[58%]
                md:min-w-0 md:col-span-1
                xl:col-span-1
                md:hover:-translate-y-1
                motion-reduce:transition-none
                motion-reduce:md:hover:translate-y-0
              `}
            >
              {/* Background glow */}
              <div className="pointer-events-none absolute -left-10 -top-16 h-44 w-44 rounded-full bg-white/10 blur-2xl" />

              <div className="pointer-events-none absolute -bottom-14 left-1/3 h-32 w-32 rounded-full bg-black/10 blur-2xl" />

              {/* Image */}
              <div
                className="absolute inset-y-0 right-0 w-[42%] overflow-hidden sm:w-[48%]"
                style={imageMask}
              >
                <img
                  src={offer.image}
                  alt={offer.title}
                  loading="lazy"
                  className="
                    h-full w-full object-cover
                    transition-transform duration-500
                    group-hover:scale-105
                    motion-reduce:transition-none
                  "
                />
              </div>

              {/* Content */}
              <div
                className="
                  relative z-10 flex w-[70%]
                  flex-col justify-center gap-1.5
                  py-4 pl-4 pr-2
                  sm:w-[68%] sm:gap-2 sm:pl-5
                "
              >
                {/* Offer tag */}
                <span
                  className="
                    inline-flex w-fit items-center gap-1.5
                    rounded-full bg-white/15 px-2.5 py-1
                    text-[10px] font-semibold text-white
                    ring-1 ring-inset ring-white/20
                    backdrop-blur-sm sm:text-[11px]
                  "
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-white" />
                  {offer.tag}
                </span>

                {/* Title */}
                <h3
                  className="
                    line-clamp-2 text-[16px] font-bold
                    leading-snug tracking-tight text-white
                    sm:text-[18px]
                  "
                >
                  {offer.title}
                </h3>

                {/* Coupon or note */}
                {offer.code ? (
                  <p
                    className="
                      flex flex-wrap items-center gap-x-2
                      gap-y-1 text-[11px] text-white/85
                      sm:text-[12px]
                    "
                  >
                    Use code

                    <span
                      className="
                        rounded-md border border-dashed
                        border-white/60 bg-white/10
                        px-2 py-0.5 font-bold
                        tracking-wider text-white
                      "
                    >
                      {offer.code}
                    </span>
                  </p>
                ) : (
                  <p className="line-clamp-1 text-[11px] text-white/85 sm:text-[12px]">
                    {offer.note}
                  </p>
                )}

                {/* Button */}
                <button
                  type="button"
                  className={`
                    mt-0.5 w-fit whitespace-nowrap
                    rounded-full bg-white px-4 py-1.5
                    text-[11px] font-bold sm:text-[12px]
                    ${offer.accent}
                    shadow-sm transition hover:shadow-md
                    focus-visible:outline-none
                    focus-visible:ring-2
                    focus-visible:ring-white/70
                    focus-visible:ring-offset-2
                    focus-visible:ring-offset-transparent
                    active:scale-95
                    motion-reduce:transition-none
                  `}
                >
                  {offer.button}
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
