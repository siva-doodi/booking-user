"use client";

import { useCallback, useEffect, useRef, useState } from "react";

// Accepts ["url", ...] or [{ url }, { image_url }, ...]
const toUrls = (images = []) =>
  (images || [])
    .map((img) => (typeof img === "string" ? img : img?.url || img?.image_url))
    .filter(Boolean);

function Photo({ src, alt, className = "", imgClassName = "object-cover" }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className={`relative overflow-hidden bg-gradient-to-br from-[#e6edf9] to-[#cfdcf3] ${className}`}>
      {!failed && (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setFailed(true)}
          className={`absolute inset-0 h-full w-full ${imgClassName}`}
        />
      )}
    </div>
  );
}

/* ---------------- Fullscreen viewer (swipe + thumbnails) ---------------- */

function Lightbox({ images, index, setIndex, onClose, name }) {
  const touchX = useRef(null);
  const thumbs = useRef(null);

  const go = useCallback(
    (dir) => setIndex((i) => (i + dir + images.length) % images.length),
    [images.length, setIndex]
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
    thumbs.current?.children[index]?.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
  }, [index]);

  return (
    <div role="dialog" aria-modal="true" aria-label={`${name} photos`} className="fixed inset-0 z-50 flex flex-col bg-black/95">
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
          className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-xl leading-none"
        >
          ✕
        </button>
      </div>

      <div
        className="flex min-h-0 flex-1 items-center justify-center px-2"
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current == null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
          touchX.current = null;
        }}
        onClick={(e) => e.target === e.currentTarget && onClose()}
      >
        <img
          key={images[index]}
          src={images[index]}
          alt={`${name} photo ${index + 1}`}
          draggable={false}
          className="max-h-full max-w-full select-none rounded-md object-contain"
        />
      </div>

      <div
        ref={thumbs}
        className="flex gap-2 overflow-x-auto px-4 py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {images.map((src, i) => (
          <button
            key={`${src}-${i}`}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Show photo ${i + 1}`}
            className={`h-14 w-20 shrink-0 overflow-hidden rounded-md transition ${
              i === index ? "opacity-100 ring-2 ring-white" : "opacity-50"
            }`}
          >
            <Photo src={src} alt="" className="h-full w-full" />
          </button>
        ))}
      </div>
    </div>
  );
}

/* ---------------- Mobile / tablet gallery (hidden on laptop) ---------------- */
/* Banner: one full-width photo at a time, same height, slides automatically. */

const AUTOPLAY_MS = 3000;

export default function BookingMobileGallery({ images = [], name = "Business" }) {
  const list = toUrls(images);
  const ref = useRef(null);
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const [viewer, setViewer] = useState(0);
  const [touching, setTouching] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    setReduceMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  const paused = open || touching || reduceMotion || list.length < 2;

  const scrollToSlide = (i) => {
    const el = ref.current;
    if (el?.clientWidth) el.scrollTo({ left: i * el.clientWidth, behavior: "smooth" });
  };

  // Slide to the next photo, loop back to the first
  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => {
      if (!document.hidden) scrollToSlide((index + 1) % list.length);
    }, AUTOPLAY_MS);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, paused, list.length]);

  if (!list.length) return null;

  return (
    <div className="mt-3 lg:hidden">
      <div className="relative overflow-hidden rounded-xl">
        <div
          ref={ref}
          onScroll={(e) => {
            const el = e.currentTarget;
            if (el.clientWidth) setIndex(Math.round(el.scrollLeft / el.clientWidth));
          }}
          onTouchStart={() => setTouching(true)}
          onTouchEnd={() => setTouching(false)}
          onTouchCancel={() => setTouching(false)}
          className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {list.map((src, i) => (
            <button
              key={`${src}-${i}`}
              type="button"
              onClick={() => {
                setViewer(i);
                setOpen(true);
              }}
              aria-label={`Open photo ${i + 1} of ${list.length}`}
              className="aspect-[2/1] w-full shrink-0 snap-center sm:aspect-[5/2]"
            >
              <Photo src={src} alt={`${name} photo ${i + 1}`} className="h-full w-full" />
            </button>
          ))}
        </div>

        {/* Light shade behind the dots */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-black/35 to-transparent" />

        {list.length > 1 && (
          <div className="absolute inset-x-0 bottom-2 flex justify-center gap-1.5">
            {list.map((src, i) => (
              <button
                key={`${src}-${i}`}
                type="button"
                aria-label={`Show photo ${i + 1}`}
                onClick={() => scrollToSlide(i)}
                className={`h-1.5 rounded-full transition-all ${
                  i === index ? "w-5 bg-white" : "w-1.5 bg-white/60"
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {open && (
        <Lightbox
          images={list}
          index={viewer}
          setIndex={setViewer}
          onClose={() => setOpen(false)}
          name={name}
        />
      )}
    </div>
  );
}