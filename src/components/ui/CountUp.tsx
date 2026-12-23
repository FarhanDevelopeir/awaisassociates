"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap, motionOk } from "@/lib/motion";

/** Counts the number in a label such as "50+" up from zero when it scrolls into view. */
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    const target = parseInt(value, 10);
    if (!el || !target || !motionOk()) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return;
    const suffix = value.slice(String(target).length);
    const counter = { n: 0 };
    const tween = gsap.to(counter, {
      n: target,
      duration: 1.2,
      ease: "power2.out",
      scrollTrigger: { trigger: el, start: "top 90%", once: true },
      onUpdate: () => {
        el.textContent = `${Math.round(counter.n)}${suffix}`;
      },
    });
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
      el.textContent = value;
    };
  }, [value]);

  return (
    <span ref={ref} className="tabular-nums">
      {value}
    </span>
  );
}
