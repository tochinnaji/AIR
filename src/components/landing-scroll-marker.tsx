"use client";

import { useEffect, useRef } from "react";

export function LandingScrollMarker() {
  const markerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const root = document.documentElement;
        const maxScroll = root.scrollHeight - window.innerHeight;
        const progress = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
        const maxTop = Math.max(0, window.innerHeight - 44);
        markerRef.current?.style.setProperty("--marker-top", `${8 + progress * maxTop}px`);
      });
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return <span className="landing-scroll-marker" ref={markerRef} aria-hidden="true" />;
}
