import { capitalise, toMarla } from "@/lib/projects";

const W = 400;
const GROUND = 206;
const MAX_H = 150;
const MAX_W = 340;
const GAP = 12;

/**
 * Stands in for a photo when a project has none: the plot sizes on offer,
 * drawn so their areas are in true proportion to each other.
 */
export function PlotPlan({ sizes }: { sizes: string[] }) {
  const plots = sizes
    .map((label) => ({ label, marla: toMarla(label) }))
    .filter((p): p is { label: string; marla: number } => p.marla !== null)
    .sort((a, b) => a.marla - b.marla);

  if (plots.length === 0) return <Buildings sizes={sizes} />;

  const raw = plots.map((p) => {
    const w = Math.sqrt(p.marla / 1.7);
    return { ...p, w, h: w * 1.7 };
  });
  const gaps = GAP * (raw.length - 1);
  const scale = Math.min(
    (MAX_W - gaps) / raw.reduce((sum, p) => sum + p.w, 0),
    MAX_H / Math.max(...raw.map((p) => p.h)),
  );
  const total = raw.reduce((sum, p) => sum + p.w * scale, gaps);
  const drawn = raw.map((p, i) => ({
    ...p,
    w: p.w * scale,
    h: p.h * scale,
    x:
      (W - total) / 2 +
      raw.slice(0, i).reduce((sum, q) => sum + q.w * scale + GAP, 0),
  }));

  return (
    <svg
      viewBox="0 0 400 250"
      preserveAspectRatio="xMidYMid slice"
      className="size-full"
      role="img"
      aria-label={`Plot sizes drawn to scale: ${sizes.join(", ")}`}
    >
      <rect width="400" height="250" fill="#ebe6e1" />
      <rect y={GROUND + 8} width="400" height="36" fill="#4a4644" />
      <path d={`M0 ${GROUND + 26}H400`} stroke="#fff" strokeWidth="2" strokeDasharray="16 12" />
      {drawn.map((p) => (
        <g key={p.label}>
          <rect x={p.x} y={GROUND - p.h} width={p.w} height={p.h} fill="#d2c9c0" stroke="#fff" strokeWidth="2.5" />
          <Roof x={p.x + p.w * 0.14} y={GROUND - p.h * 0.88} w={p.w * 0.72} h={p.h * 0.56} />
          <rect x={p.x + p.w * 0.38} y={GROUND - p.h * 0.32} width={p.w * 0.24} height={p.h * 0.32} fill="#f7f4f1" />
          <text x={p.x + p.w / 2} y={GROUND - p.h - 9} textAnchor="middle" fontSize="15" fontWeight="600" fill="#1f1d1c">
            {p.marla >= 20 ? `${p.marla / 20} kanal` : p.marla}
          </text>
        </g>
      ))}
      {drawn[0].marla < 20 && (
        <text x="14" y="24" fontSize="15" fill="#1f1d1c">
          Plot sizes in marla, to scale
        </text>
      )}
    </svg>
  );
}

/** A hipped roof seen from above, lit from the left. */
function Roof({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  const mid = x + w / 2;
  const top = y + w * 0.42;
  const bottom = y + h - w * 0.42;
  return (
    <>
      <path d={`M${x} ${y}L${mid} ${top}V${bottom}L${x} ${y + h}z`} fill="#e07a35" />
      <path d={`M${x} ${y}H${x + w}L${mid} ${top}z`} fill="#c94f00" />
      <path d={`M${x + w} ${y}V${y + h}L${mid} ${bottom}V${top}z`} fill="#8a3600" />
      <path d={`M${x} ${y + h}H${x + w}L${mid} ${bottom}z`} fill="#a94200" />
    </>
  );
}

function Buildings({ sizes }: { sizes: string[] }) {
  const windows = (x: number, y: number, cols: number, rows: number) =>
    Array.from({ length: cols * rows }, (_, i) => (
      <rect
        key={`${x}-${i}`}
        x={x + (i % cols) * 18}
        y={y + Math.floor(i / cols) * 20}
        width="10"
        height="11"
        fill="#f6cfae"
      />
    ));

  return (
    <svg
      viewBox="0 0 400 250"
      preserveAspectRatio="xMidYMid slice"
      className="size-full"
      role="img"
      aria-label={`Illustration of property types: ${sizes.map(capitalise).join(", ")}`}
    >
      <rect width="400" height="250" fill="#ebe6e1" />
      <path d="M0 150 70 92l52 34 78-62 84 58 50-26 66 50v104H0z" fill="#d2c9c0" />
      <rect y="206" width="400" height="44" fill="#4a4644" />
      <path d="M44 150h84v56H44z" fill="#fff" />
      <path d="M36 150h100v-9H36zM60 122h52v19H60z" fill="#1f1d1c" />
      <path d="M78 176h18v30H78z" fill="#c94f00" />
      <path d="M160 66h90v140h-90z" fill="#1f1d1c" />
      {windows(173, 80, 4, 5)}
      <path d="M274 126h88v80h-88z" fill="#c94f00" />
      <path d="M274 172h88v34h-88z" fill="#f7f4f1" />
      {windows(287, 140, 4, 1)}
    </svg>
  );
}
