"use client";

import { useLayoutEffect, useRef, type ElementType, type ReactNode } from "react";
import { gsap, motionOk, ScrollTrigger } from "@/lib/motion";

type RevealProps = {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  /** Animate each direct child in turn instead of the block as a whole. */
  stagger?: boolean;
};

/**
 * Fades content up as it scrolls into view. The server HTML is always visible,
 * and only content still below the screen is hidden first, so nothing flashes
 * and nothing goes missing if JavaScript fails.
 */
export function Reveal({
  children,
  as: Tag = "div",
  className,
  stagger = false,
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || !motionOk()) return;
    const targets = (stagger ? Array.from(el.children) : [el]).filter(
      (t) => t.getBoundingClientRect().top > window.innerHeight * 0.9,
    );
    if (targets.length === 0) return;

    const ctx = gsap.context(() => {
      gsap.set(targets, { opacity: 0, y: 28 });
      // Batching keeps rows that wrap on phones appearing one by one.
      ScrollTrigger.batch(targets, {
        start: "top 90%",
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: "power3.out",
            stagger: 0.09,
            clearProps: "opacity,transform",
          }),
      });
    });
    return () => ctx.revert();
  }, [stagger]);

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
