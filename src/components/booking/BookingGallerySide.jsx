"use client";

import { useState } from "react";
import { Photo, Svg, CheckIcon, ClockIcon } from "../booking/BookingUI";

const includedItems = [
  "Professional consultation",
  "Expert service by trained stylists",
  "Premium quality products",
];

export default function BookingGallerySide({ images = [], name = "", onOpen }) {
  const [active, setActive] = useState(0);

  const thumbs = images.slice(0, 3);
  const more = images.length - thumbs.length;

  return (
    <aside className="hidden overflow-hidden rounded-xl border border-[#DAE2EC] bg-white p-3.5 shadow-[0_10px_30px_-22px_rgba(15,35,75,0.35)] lg:sticky lg:top-24 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:block">
      {/* Main image */}
      {images.length > 0 && (
        <button
          type="button"
          onClick={() => onOpen(active)}
          aria-label="Open photo"
          className="group block aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-lg bg-[#f3f7fd]"
        >
          <Photo
            key={images[active]}
            src={images[active]}
            alt={`${name} photo ${active + 1}`}
            className="h-full w-full"
            imgClassName="transition-transform duration-500 group-hover:scale-105"
          />
        </button>
      )}

      {/* Thumbnails */}
      {thumbs.length > 1 && (
        <div className="mt-2 grid grid-cols-3 gap-2">
          {thumbs.map((src, i) => {
            const isLast = i === thumbs.length - 1 && more > 0;

            return (
              <button
                key={`${src}-${i}`}
                type="button"
                onClick={() => (isLast ? onOpen(i) : setActive(i))}
                aria-label={isLast ? `View all ${images.length} photos` : `Show photo ${i + 1}`}
                className={`relative aspect-[4/3] cursor-pointer overflow-hidden rounded-md transition ${
                  i === active && !isLast
                    ? "ring-2 ring-[#134a8e] ring-offset-1"
                    : "opacity-90 hover:opacity-100"
                }`}
              >
                <Photo src={src} className="h-full w-full" />
                {isLast && (
                  <span className="absolute inset-0 flex items-center justify-center bg-[#102d55]/55 text-sm font-bold text-white">
                    +{more}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}

      {/* Selected service */}
      <div className="mt-3 overflow-hidden rounded-lg border border-[#DAE2EC] bg-[#f3f7fd]">
        <div className="border-t border-[#DAE2EC] bg-white/70 p-3.5">
          <h3 className="mb-2.5 text-sm font-bold text-slate-900">What&apos;s Included?</h3>
          <ul className="space-y-2.5">
            {includedItems.map((item) => (
              <li key={item} className="flex items-start gap-2 text-xs leading-relaxed text-slate-700">
                <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center text-[#134a8e]">
                  <CheckIcon className="h-3.5 w-3.5" />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </aside>
  );
}