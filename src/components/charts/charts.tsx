"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

/* ---------------- Area / line trend ---------------- */
export function AreaTrend({
  data,
  height = 200,
  className,
}: {
  data: { m: string; sessions: number }[];
  height?: number;
  className?: string;
}) {
  const w = 560;
  const pad = 28;
  const max = Math.max(...data.map((d) => d.sessions)) * 1.15;
  const stepX = (w - pad * 2) / (data.length - 1);
  const x = (i: number) => pad + i * stepX;
  const y = (v: number) => height - pad - (v / max) * (height - pad * 2);
  const line = data.map((d, i) => `${i === 0 ? "M" : "L"}${x(i)},${y(d.sessions)}`).join(" ");
  const area = `${line} L${x(data.length - 1)},${height - pad} L${x(0)},${height - pad} Z`;

  return (
    <svg viewBox={`0 0 ${w} ${height}`} className={cn("w-full", className)} role="img" aria-label="Sessions trend">
      <defs>
        <linearGradient id="area-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7d3c98" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#7d3c98" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="area-line" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#9b59b6" />
          <stop offset="100%" stopColor="#5b2c6f" />
        </linearGradient>
      </defs>
      {[0.25, 0.5, 0.75, 1].map((g) => (
        <line key={g} x1={pad} x2={w - pad} y1={y(max * g)} y2={y(max * g)} stroke="rgba(91,44,111,0.08)" />
      ))}
      <motion.path
        d={area}
        fill="url(#area-fill)"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.3 }}
      />
      <motion.path
        d={line}
        fill="none"
        stroke="url(#area-line)"
        strokeWidth={3}
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
      />
      {data.map((d, i) => (
        <g key={d.m}>
          <motion.circle
            cx={x(i)}
            cy={y(d.sessions)}
            r={4}
            fill="#fff"
            stroke="#7d3c98"
            strokeWidth={2.5}
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 + i * 0.08, type: "spring", stiffness: 400, damping: 18 }}
          />
          <text x={x(i)} y={height - 8} textAnchor="middle" className="fill-[#5c5566]" fontSize="11">
            {d.m}
          </text>
        </g>
      ))}
    </svg>
  );
}

/* ---------------- Bar comparison ---------------- */
export function BarCompare({
  data,
  className,
}: {
  data: { name: string; before: number; now: number }[];
  className?: string;
}) {
  return (
    <div className={cn("space-y-4", className)}>
      {data.map((d, i) => (
        <div key={d.name}>
          <div className="mb-1.5 flex items-center justify-between text-sm">
            <span className="font-medium text-plum-900">{d.name}</span>
            <span className="font-semibold tabular-nums text-purple">
              {d.before} → {d.now}
            </span>
          </div>
          <div className="relative h-3 overflow-hidden rounded-full bg-plum/8">
            <motion.div
              className="absolute inset-y-0 left-0 rounded-full bg-lavender"
              initial={{ width: 0 }}
              whileInView={{ width: `${d.before}%` }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.06 }}
            />
            <motion.div
              className="absolute inset-y-0 left-0 rounded-full gradient-brand"
              initial={{ width: 0 }}
              whileInView={{ width: `${d.now}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

/* ---------------- Donut ---------------- */
export function Donut({
  data,
  size = 180,
}: {
  data: { name: string; value: number; color: string }[];
  size?: number;
}) {
  const stroke = 26;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const total = data.reduce((s, d) => s + d.value, 0);
  let acc = 0;

  return (
    <div className="flex flex-wrap items-center gap-6">
      <svg width={size} height={size} className="-rotate-90 shrink-0">
        {data.map((d) => {
          const frac = d.value / total;
          const dash = frac * c;
          const offset = -acc * c;
          acc += frac;
          return (
            <motion.circle
              key={d.name}
              cx={size / 2}
              cy={size / 2}
              r={r}
              fill="none"
              stroke={d.color}
              strokeWidth={stroke}
              strokeDasharray={`${dash} ${c - dash}`}
              initial={{ strokeDashoffset: c }}
              whileInView={{ strokeDashoffset: offset }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            />
          );
        })}
      </svg>
      <ul className="space-y-2">
        {data.map((d) => (
          <li key={d.name} className="flex items-center gap-2.5 text-sm">
            <span className="h-3 w-3 rounded-full" style={{ background: d.color }} />
            <span className="text-ink-soft">{d.name}</span>
            <span className="font-semibold tabular-nums text-plum-900">{d.value}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------------- Mini sparkline ---------------- */
export function Sparkline({ points, className }: { points: number[]; className?: string }) {
  const w = 80;
  const h = 28;
  const max = Math.max(...points);
  const min = Math.min(...points);
  const range = max - min || 1;
  const step = w / (points.length - 1);
  const d = points
    .map((p, i) => `${i === 0 ? "M" : "L"}${i * step},${h - ((p - min) / range) * h}`)
    .join(" ");
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className={cn("h-7 w-20", className)} preserveAspectRatio="none">
      <motion.path
        d={d}
        fill="none"
        stroke="#9b59b6"
        strokeWidth={2}
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      />
    </svg>
  );
}
