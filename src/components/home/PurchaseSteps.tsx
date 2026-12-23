"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap, motionOk } from "@/lib/motion";

type PurchaseStepsProps = {
  steps: { title: string; text: string }[];
  highlight: number;
};

/** The buying timeline. An orange line follows the visitor's scroll. */
export function PurchaseSteps({ steps, highlight }: PurchaseStepsProps) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!ref.current || !motionOk()) return;
    const mm = gsap.matchMedia(ref);
    mm.add(
      { wide: "(min-width: 1024px)", narrow: "(max-width: 1023.98px)" },
      (context) => {
        const axis = context.conditions?.wide ? "scaleX" : "scaleY";
        gsap.fromTo(
          "[data-progress]",
          { [axis]: 0 },
          {
            [axis]: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ref.current,
              start: "top 75%",
              end: context.conditions?.wide ? "top 30%" : "bottom 60%",
              scrub: 0.6,
            },
          },
        );
      },
    );
    return () => mm.revert();
  }, []);

  return (
    <div ref={ref} className="relative mt-10 lg:mt-14">
      <span
        data-progress
        aria-hidden="true"
        className="absolute left-0 top-0 h-full w-0.5 origin-top-left bg-ember lg:h-0.5 lg:w-full"
      />
      <ol className="grid gap-x-6 lg:grid-cols-5">
        {steps.map((step, i) => (
          <li
            key={step.title}
            className="relative border-l-2 border-white/25 pb-9 pl-7 last:pb-0 lg:border-l-0 lg:border-t-2 lg:pb-0 lg:pl-0 lg:pt-8"
          >
            <span
              aria-hidden="true"
              className={`absolute -left-[9px] top-1 size-4 rounded-full lg:-top-[9px] lg:left-0 ${i === highlight ? "bg-ember ring-4 ring-ember/30" : "bg-on-ink"}`}
            />
            <h3 className="text-xl">{step.title}</h3>
            <p className="mt-2 text-on-ink">{step.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
