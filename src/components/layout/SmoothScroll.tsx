"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap, motionOk, ScrollTrigger } from "@/lib/motion";

/** Eases mouse-wheel scrolling. Touch scrolling stays native. */
export function SmoothScroll() {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (!motionOk()) return;
    const lenis = new Lenis({ lerp: 0.14, anchors: { offset: -88 } });
    const raf = (time: number) => lenis.raf(time * 1000);
    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(raf);
    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Drop leftover momentum so a new page doesn't keep scrolling.
  useEffect(() => {
    lenisRef.current?.scrollTo(window.scrollY, {
      immediate: true,
      force: true,
    });
    ScrollTrigger.refresh();
  }, [pathname]);

  return null;
}
