"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import { gsap, motionOk } from "@/lib/motion";

type ParallaxProps = {
  children: ReactNode;
  className?: string;
  /** Vertical travel, as a percentage of the element's own height. */
  from: number;
  to: number;
  /** ScrollTrigger start; use "top top" for content at the top of a page. */
  start?: string;
};

export function Parallax({
  children,
  className,
  from,
  to,
  start = "top bottom",
}: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || !motionOk()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { yPercent: from },
        {
          yPercent: to,
          ease: "none",
          scrollTrigger: {
            trigger: el.parentElement,
            start,
            end: "bottom top",
            scrub: true,
          },
        },
      );
    });
    return () => ctx.revert();
  }, [from, to, start]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
