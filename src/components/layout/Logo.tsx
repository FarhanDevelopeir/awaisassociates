/** The connecting line is drawn heavier than in the master logo so it stays visible at small sizes. */
export function LogoMark({
  className = "h-10 w-auto lg:h-11",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="383 233 315 432"
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    >
      <g className="fill-ember">
        <path d="M383 233h35.5a81 81 0 0 1 81 81v351H475a92 92 0 0 1-92-92z" />
        <circle cx="636.5" cy="603" r="60.5" />
      </g>
      <path
        d="M499 414.5h28a50 50 0 0 1 50 50V603"
        fill="none"
        strokeWidth="11"
        className="stroke-ember"
      />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="flex items-center gap-3">
      <LogoMark />
      <span className="flex flex-col uppercase leading-none">
        <span className="font-bold tracking-[-0.01em] text-white sm:text-lg sm:leading-none">
          Awais Associates
        </span>
        <span className="mt-1.5 text-[0.6875rem] font-medium tracking-[0.32em] text-[#e8702a]">
          Real Estate
        </span>
      </span>
    </span>
  );
}
