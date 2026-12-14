"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Photo, ChevronLeft, ChevronRight, CloseIcon } from "../booking/BookingUI";

const AUTOPLAY_MS = 3000;

/* ---- Mobile / tablet banner slider (hidden on xl) ---- */
export default function BookingMobileGallery({ images = [], name = "", onOpen, viewerOpen }) {
  const ref = useRef(null);
  const [index, setIndex] = useState(0);
  const [touching, setTouching] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    setReduceMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  const paused = viewerOpen || touching || reduceMotion || images.length < 2;

  const scrollToSlide = (i) => {
    const el = ref.current;
    if (el?.clientWidth) el.scrollTo({ left: i * el.clientWidth, behavior: "smooth" });
  };

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => {
      if (!document.hidden) scrollToSlide((index + 1) % images.length);
    }, AUTOPLAY_MS);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, paused, images.length]);

  if (!images.length) return null;

  return (
    <div className="mt-3 xl:hidden">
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
          {images.map((src, i) => (
            <button
              key={`${src}-${i}`}
              type="button"
              onClick={() => onOpen?.(i)}
              aria-label={`Open photo ${i + 1} of ${images.length}`}
              className="aspect-[2/1] w-full shrink-0 snap-center sm:aspect-[5/2]"
            >
              <Photo src={src} alt={`${name} photo ${i + 1}`} className="h-full w-full" />
            </button>
          ))}
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-black/35 to-transparent" />

        {images.length > 1 && (
          <div className="absolute inset-x-0 bottom-2 flex justify-center gap-1.5">
            {images.map((src, i) => (
              <button
                key={`${src}-dot-${i}`}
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
    </div>
  );
}

/* ---- Fullscreen lightbox ---- */
export function Lightbox({ images, index, onClose, onChange, name }) {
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

        {images.length > 1 && (
          <>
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
          </>
        )}
      </div>

      <div
        ref={thumbsRef}
        className="flex gap-2 overflow-x-auto px-4 py-3 [scrollbar-width:none] sm:justify-center [&::-webkit-scrollbar]:hidden"
      >
        {images.map((src, i) => (
          <button
            key={`${src}-thumb-${i}`}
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