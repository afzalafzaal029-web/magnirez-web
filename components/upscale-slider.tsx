"use client";

import { useCallback, useRef, useState } from "react";
import type {
  KeyboardEvent as ReactKeyboardEvent,
  PointerEvent as ReactPointerEvent,
} from "react";
import { Grid3x3, MoveHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/* Scene geometry                                                      */
/* ------------------------------------------------------------------ */

const VIEW_W = 640;
const VIEW_H = 360;
const HORIZON = 248;
const SUN_X = 448;
const SUN_Y = 118;
const SUN_R = 34;
const GRID_COLS = 40;
const GRID_ROWS = 23;
const CELL_W = VIEW_W / GRID_COLS;
const CELL_H = VIEW_H / GRID_ROWS;

const MIN_POSITION = 8;
const MAX_POSITION = 92;

const PRESETS = [
  { label: "360p", value: MAX_POSITION },
  { label: "Split", value: 50 },
  { label: "4K", value: MIN_POSITION },
] as const;

type Rgb = readonly [number, number, number];

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

function mix(a: Rgb, b: Rgb, t: number): Rgb {
  const k = clamp01(t);
  return [
    a[0] + (b[0] - a[0]) * k,
    a[1] + (b[1] - a[1]) * k,
    a[2] + (b[2] - a[2]) * k,
  ];
}

function cssColor(color: Rgb): string {
  return `rgb(${Math.round(color[0])}, ${Math.round(color[1])}, ${Math.round(color[2])})`;
}

const PALETTE = {
  skyTop: [5, 10, 22],
  skyMid: [18, 38, 86],
  skyHorizon: [88, 151, 214],
  sunCore: [235, 246, 255],
  sunGlow: [125, 211, 252],
  ridgeFarTop: [63, 100, 168],
  ridgeFarBottom: [34, 60, 112],
  ridgeMidTop: [36, 63, 118],
  ridgeMidBottom: [22, 41, 79],
  ridgeNearTop: [21, 38, 73],
  ridgeNearBottom: [12, 23, 48],
  waterTop: [42, 99, 168],
  waterMid: [18, 48, 92],
  waterBottom: [6, 13, 28],
  reflection: [186, 230, 253],
} satisfies Record<string, Rgb>;

const ridgeFar = (x: number) =>
  176 + 24 * Math.sin(x * 0.011 + 0.5) + 10 * Math.sin(x * 0.027 + 2.1);
const ridgeMid = (x: number) =>
  202 + 19 * Math.sin(x * 0.015 + 2.4) + 8 * Math.sin(x * 0.034 + 0.3);
const ridgeNear = (x: number) =>
  228 + 13 * Math.sin(x * 0.019 + 4.2) + 6 * Math.sin(x * 0.042 + 1.4);

/** Topmost scene layer covering a point, mirroring the crisp SVG draw order. */
function sceneColor(px: number, py: number): Rgb {
  if (py < HORIZON) {
    let sky: Rgb;
    if (py < 130) {
      sky = mix(PALETTE.skyTop, PALETTE.skyMid, py / 130);
    } else {
      sky = mix(
        PALETTE.skyMid,
        PALETTE.skyHorizon,
        (py - 130) / (HORIZON - 130),
      );
    }

    const distance = Math.hypot(px - SUN_X, py - SUN_Y);
    if (distance <= SUN_R) {
      return PALETTE.sunCore;
    }
    if (distance < SUN_R + 92) {
      const glow = Math.pow(1 - (distance - SUN_R) / 92, 2.1);
      sky = mix(sky, PALETTE.sunGlow, glow * 0.9);
    }

    const nearDepth = clamp01((py - ridgeNear(px)) / (HORIZON - ridgeNear(px)));
    if (py >= ridgeNear(px)) {
      return mix(PALETTE.ridgeNearTop, PALETTE.ridgeNearBottom, nearDepth);
    }
    const midDepth = clamp01((py - ridgeMid(px)) / (HORIZON - ridgeMid(px)));
    if (py >= ridgeMid(px)) {
      return mix(PALETTE.ridgeMidTop, PALETTE.ridgeMidBottom, midDepth);
    }
    const farDepth = clamp01((py - ridgeFar(px)) / (HORIZON - ridgeFar(px)));
    if (py >= ridgeFar(px)) {
      return mix(PALETTE.ridgeFarTop, PALETTE.ridgeFarBottom, farDepth);
    }
    return sky;
  }

  const t = (py - HORIZON) / (VIEW_H - HORIZON);
  let water: Rgb;
  if (t < 0.3) {
    water = mix(PALETTE.waterTop, PALETTE.waterMid, t / 0.3);
  } else {
    water = mix(PALETTE.waterMid, PALETTE.waterBottom, (t - 0.3) / 0.7);
  }

  const dx = Math.abs(px - SUN_X);
  const halfWidth = 20 + t * 48;
  if (dx < halfWidth) {
    const shimmer = 0.55 + 0.45 * Math.sin(py * 0.42 + px * 0.06);
    const strength =
      Math.pow(1 - dx / halfWidth, 1.6) *
      (1 - t * 0.45) *
      (0.35 + 0.45 * shimmer);
    water = mix(water, PALETTE.reflection, strength);
  }

  return water;
}

const coarseCells: Array<{ x: number; y: number; fill: string }> = [];
for (let row = 0; row < GRID_ROWS; row += 1) {
  for (let col = 0; col < GRID_COLS; col += 1) {
    const fill = cssColor(
      sceneColor((col + 0.5) * CELL_W, (row + 0.5) * CELL_H),
    );
    coarseCells.push({ x: col * CELL_W, y: row * CELL_H, fill });
  }
}

function ridgePath(ridge: (x: number) => number): string {
  const points: string[] = [];
  for (let x = 0; x <= VIEW_W; x += 8) {
    points.push(`${x === 0 ? "M" : "L"}${x} ${ridge(x).toFixed(1)}`);
  }
  return `${points.join(" ")} L${VIEW_W} ${HORIZON} L0 ${HORIZON} Z`;
}

function ridgeLine(ridge: (x: number) => number): string {
  const points: string[] = [];
  for (let x = 0; x <= VIEW_W; x += 6) {
    points.push(`${x === 0 ? "M" : "L"}${x} ${ridge(x).toFixed(1)}`);
  }
  return points.join(" ");
}

const farPath = ridgePath(ridgeFar);
const midPath = ridgePath(ridgeMid);
const nearPath = ridgePath(ridgeNear);
const farLine = ridgeLine(ridgeFar);
const midLine = ridgeLine(ridgeMid);
const nearLine = ridgeLine(ridgeNear);

function makeStars() {
  const stars: Array<{ x: number; y: number; r: number; o: number }> = [];
  let seed = 20261219;
  const random = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 0xffffffff;
  };

  for (let index = 0; index < 34; index += 1) {
    const x = random() * VIEW_W;
    const y = random() * 168;
    if (Math.hypot(x - SUN_X, y - SUN_Y) < 138) {
      continue;
    }
    stars.push({
      x: Number(x.toFixed(1)),
      y: Number(y.toFixed(1)),
      r: Number((0.5 + random()).toFixed(2)),
      o: Number((0.2 + random() * 0.55).toFixed(2)),
    });
  }

  return stars;
}

const stars = makeStars();

const reflection = Array.from({ length: 15 }, (_, index) => {
  const t = index / 14;
  const width = 42 + t * 92;
  return {
    x: Number(
      (SUN_X - width / 2 + Math.sin(index * 1.9) * (3 + t * 7)).toFixed(1),
    ),
    y: Number((HORIZON + 6 + t * 96).toFixed(1)),
    width: Number(width.toFixed(1)),
    height: Number((2 + t * 2.6).toFixed(1)),
    opacity: Number((0.5 - t * 0.28).toFixed(2)),
  };
});

const waterLines = Array.from({ length: 7 }, (_, index) => ({
  y: Number((HORIZON + 10 + index * 14).toFixed(1)),
  opacity: Number((0.055 - index * 0.005).toFixed(3)),
}));

const crispScene = (
  <svg
    viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
    preserveAspectRatio="xMidYMid slice"
    className="size-full"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="mz-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#050a16" />
        <stop offset="0.524" stopColor="#122656" />
        <stop offset="1" stopColor="#5897d6" />
      </linearGradient>
      <radialGradient id="mz-glow" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#f0f9ff" stopOpacity="0.95" />
        <stop offset="0.3" stopColor="#7dd3fc" stopOpacity="0.55" />
        <stop offset="0.68" stopColor="#38bdf8" stopOpacity="0.14" />
        <stop offset="1" stopColor="#38bdf8" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="mz-sun" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#ffffff" />
        <stop offset="0.68" stopColor="#e0f2fe" />
        <stop offset="1" stopColor="#bae6fd" />
      </radialGradient>
      <linearGradient id="mz-far" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#3f64a8" />
        <stop offset="1" stopColor="#223c70" />
      </linearGradient>
      <linearGradient id="mz-mid" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#243f76" />
        <stop offset="1" stopColor="#16294f" />
      </linearGradient>
      <linearGradient id="mz-near" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#152649" />
        <stop offset="1" stopColor="#0c1730" />
      </linearGradient>
      <linearGradient id="mz-water" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#2a63a8" />
        <stop offset="0.3" stopColor="#12305c" />
        <stop offset="1" stopColor="#060d1c" />
      </linearGradient>
      <linearGradient id="mz-haze" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#93c5fd" stopOpacity="0" />
        <stop offset="1" stopColor="#93c5fd" stopOpacity="0.3" />
      </linearGradient>
    </defs>

    <rect width={VIEW_W} height={HORIZON} fill="url(#mz-sky)" />

    {stars.map((star, index) => (
      <circle
        key={`star-${index}`}
        cx={star.x}
        cy={star.y}
        r={star.r}
        fill="#e0f2fe"
        opacity={star.o}
      />
    ))}

    <ellipse cx="160" cy="104" rx="150" ry="9" fill="#93c5fd" opacity="0.07" />
    <ellipse cx="520" cy="86" rx="110" ry="7" fill="#93c5fd" opacity="0.06" />
    <ellipse cx="330" cy="148" rx="170" ry="8" fill="#bae6fd" opacity="0.06" />

    <circle cx={SUN_X} cy={SUN_Y} r="126" fill="url(#mz-glow)" />
    <circle cx={SUN_X} cy={SUN_Y} r={SUN_R} fill="url(#mz-sun)" />
    <circle
      cx={SUN_X}
      cy={SUN_Y}
      r={SUN_R}
      fill="none"
      stroke="#ffffff"
      strokeOpacity="0.5"
      strokeWidth="1"
    />

    <path d={farPath} fill="url(#mz-far)" />
    <path
      d={farLine}
      fill="none"
      stroke="#bfdbfe"
      strokeOpacity="0.32"
      strokeWidth="0.9"
      strokeLinejoin="round"
    />
    <path d={midPath} fill="url(#mz-mid)" />
    <path
      d={midLine}
      fill="none"
      stroke="#93c5fd"
      strokeOpacity="0.22"
      strokeWidth="0.9"
      strokeLinejoin="round"
    />
    <path d={nearPath} fill="url(#mz-near)" />
    <path
      d={nearLine}
      fill="none"
      stroke="#93c5fd"
      strokeOpacity="0.16"
      strokeWidth="0.9"
      strokeLinejoin="round"
    />

    <rect y="218" width={VIEW_W} height="30" fill="url(#mz-haze)" />

    <rect y={HORIZON} width={VIEW_W} height={VIEW_H - HORIZON} fill="url(#mz-water)" />

    {reflection.map((line, index) => (
      <rect
        key={`reflection-${index}`}
        x={line.x}
        y={line.y}
        width={line.width}
        height={line.height}
        rx={line.height / 2}
        fill="#bae6fd"
        opacity={line.opacity}
      />
    ))}

    {waterLines.map((line, index) => (
      <line
        key={`water-${index}`}
        x1="0"
        x2={VIEW_W}
        y1={line.y}
        y2={line.y}
        stroke="#cbd5e1"
        strokeOpacity={line.opacity}
        strokeWidth="0.6"
      />
    ))}
  </svg>
);

const coarseScene = (
  <svg
    viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
    preserveAspectRatio="xMidYMid slice"
    className="size-full"
    shapeRendering="crispEdges"
    aria-hidden="true"
  >
    {coarseCells.map((cell, index) => (
      <rect
        key={`cell-${index}`}
        x={cell.x}
        y={cell.y}
        width={CELL_W + 0.4}
        height={CELL_H + 0.4}
        fill={cell.fill}
      />
    ))}
  </svg>
);

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */

function clampPosition(value: number): number {
  return Math.min(MAX_POSITION, Math.max(MIN_POSITION, value));
}

export function UpscaleSlider() {
  const [position, setPosition] = useState(50);
  const [showGrid, setShowGrid] = useState(false);
  const [dragging, setDragging] = useState(false);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const handleRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const stage = stageRef.current;
    if (!stage) {
      return;
    }
    const rect = stage.getBoundingClientRect();
    if (rect.width <= 0) {
      return;
    }
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPosition(clampPosition(Math.round(next * 10) / 10));
  }, []);

  function handlePointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    if (event.pointerType === "mouse" && event.button !== 0) {
      return;
    }
    draggingRef.current = true;
    setDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
    updateFromClientX(event.clientX);
    handleRef.current?.focus({ preventScroll: true });
  }

  function handlePointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    if (!draggingRef.current) {
      return;
    }
    updateFromClientX(event.clientX);
  }

  function handlePointerEnd(event: ReactPointerEvent<HTMLDivElement>) {
    if (!draggingRef.current) {
      return;
    }
    draggingRef.current = false;
    setDragging(false);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  }

  function handleKeyDown(event: ReactKeyboardEvent<HTMLDivElement>) {
    const step = event.shiftKey ? 10 : 2;
    let next: number | null = null;

    switch (event.key) {
      case "ArrowLeft":
      case "ArrowDown":
        next = position - step;
        break;
      case "ArrowRight":
      case "ArrowUp":
        next = position + step;
        break;
      case "PageDown":
        next = position - 10;
        break;
      case "PageUp":
        next = position + 10;
        break;
      case "Home":
        next = MIN_POSITION;
        break;
      case "End":
        next = MAX_POSITION;
        break;
      default:
        return;
    }

    event.preventDefault();
    setPosition(clampPosition(next));
  }

  const rounded = Math.round(position);
  const clipPath = `inset(0 ${(100 - position).toFixed(2)}% 0 0)`;

  return (
    <div className="min-w-0">
      <div className="rounded-xl border border-border bg-surface p-1.5 sm:p-2">
        <div
          ref={stageRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          onLostPointerCapture={() => {
            draggingRef.current = false;
            setDragging(false);
          }}
          className="relative aspect-video w-full touch-pan-y select-none rounded-lg bg-[#050a16]"
        >
          <div className="absolute inset-0 overflow-hidden rounded-lg">
            <div className="absolute inset-0">{crispScene}</div>
            <div className="absolute inset-0" style={{ clipPath }}>
              {coarseScene}
            </div>

            {showGrid ? (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  clipPath,
                  backgroundImage:
                    "linear-gradient(to right, rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.2) 1px, transparent 1px)",
                  backgroundSize: `${(100 / GRID_COLS).toFixed(4)}% ${(100 / GRID_ROWS).toFixed(4)}%`,
                }}
              />
            ) : null}

            <span className="pointer-events-none absolute left-2.5 top-2.5 z-10 inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-black/55 px-2 py-1 font-mono text-[9.5px] uppercase tracking-[0.12em] text-white/90 backdrop-blur-sm sm:left-3 sm:top-3 sm:text-[10px]">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-[1px] bg-white/50"
              />
              360p source
            </span>
            <span className="pointer-events-none absolute right-2.5 top-2.5 z-10 inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-black/55 px-2 py-1 font-mono text-[9.5px] uppercase tracking-[0.12em] text-white/90 backdrop-blur-sm sm:right-3 sm:top-3 sm:text-[10px]">
              4K · Lanczos
              <span
                aria-hidden="true"
                className="size-1.5 rounded-[1px] bg-blue-400"
              />
            </span>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-10 rounded-lg ring-1 ring-inset ring-white/10"
            />
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 z-20 w-0.5 -translate-x-1/2 bg-white/85 shadow-[0_0_0_1px_rgba(0,0,0,0.28)]"
            style={{ left: `${position}%` }}
          />

          <div
            ref={handleRef}
            role="slider"
            tabIndex={0}
            aria-label="Compare 360p source and 4K output"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={rounded}
            aria-valuetext={`${rounded}% 360p source, ${100 - rounded}% 4K output`}
            aria-describedby="upscale-slider-hint"
            onKeyDown={handleKeyDown}
            className={cn(
              "absolute top-1/2 z-30 inline-flex size-9 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize touch-none items-center justify-center rounded-full bg-blue-600 text-white shadow-[0_6px_20px_rgba(0,0,0,0.45)] ring-2 ring-white/90 transition-transform duration-150 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:size-10",
              dragging && "scale-105",
            )}
            style={{ left: `${position}%` }}
          >
            <MoveHorizontal className="size-4" aria-hidden="true" />
          </div>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <div
          role="group"
          aria-label="Comparison presets"
          className="inline-flex rounded-lg border border-border bg-surface p-0.5"
        >
          {PRESETS.map((preset) => {
            const active = Math.abs(position - preset.value) < 0.5;
            return (
              <button
                key={preset.label}
                type="button"
                onClick={() => setPosition(preset.value)}
                aria-pressed={active}
                className={cn(
                  "rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                  active
                    ? "bg-foreground text-background"
                    : "text-muted hover:text-foreground",
                )}
              >
                {preset.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setShowGrid((value) => !value)}
          aria-pressed={showGrid}
          className={cn(
            "inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-[11px] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
            showGrid
              ? "border-blue-600/60 bg-blue-600/10 text-blue-700 dark:text-blue-300"
              : "border-border bg-surface text-muted hover:text-foreground",
          )}
        >
          <Grid3x3 className="size-3.5" aria-hidden="true" />
          Pixel grid
        </button>
      </div>

      <p
        id="upscale-slider-hint"
        className="mt-2 font-mono text-[11px] leading-5 text-muted"
      >
        Drag the handle, click the frame, or use the arrow keys. Left is the
        coarse 360p source; right is the 4K Lanczos target.
      </p>
    </div>
  );
}
