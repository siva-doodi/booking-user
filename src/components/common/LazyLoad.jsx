"use client";

import { useEffect, useRef, useState } from "react";

export default function LazyHomeCards({
  title,
  button,
  buttonLink,
  businesses,
}) {
  const sectionRef = useRef(null);
  const [HomeCardsComponent, setHomeCardsComponent] = useState(null);

  useEffect(() => {
    const element = sectionRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      async ([entry]) => {
        if (entry.isIntersecting) {
          observer.disconnect();

          const module = await import("@/components/common/HomeCards");

          setHomeCardsComponent(() => module.default);
        }
      },
      {
        rootMargin: "100px",
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={sectionRef} className="min-h-[300px]">
      {HomeCardsComponent ? (
        <HomeCardsComponent
          title={title}
          button={button}
          buttonLink={buttonLink}
          businesses={businesses}
        />
      ) : null}
    </div>
  );
}