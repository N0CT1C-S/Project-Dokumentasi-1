import { useEffect, useRef, useState } from "react";
import { animate, AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { getLanguageChartColor } from "../../data/languageMeta";

const FALLBACK_COLORS = [
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-5)",
  "var(--chart-6)"
];

const EASE = [0.22, 1, 0.36, 1];

function resolveColor(label, idx) {
  return getLanguageChartColor(label, FALLBACK_COLORS[idx % FALLBACK_COLORS.length]);
}

function pickAxisLabelIndices(points, plotW) {
  if (points.length <= 1) return new Set(points.map((_, idx) => idx));
  const lastIdx = points.length - 1;
  const maxLabels = Math.max(2, Math.floor(plotW / 64));
  const step = Math.max(1, Math.ceil(lastIdx / (maxLabels - 1)));
  const candidates = [];
  for (let idx = 0; idx < points.length; idx += step) candidates.push(idx);
  if (candidates[candidates.length - 1] !== lastIdx) candidates.push(lastIdx);

  const gap = 12;
  const boxOf = (idx) => {
    const width = String(points[idx].label).length * 6.4 + 4;
    if (idx === 0) return { left: points[idx].x, right: points[idx].x + width };
    if (idx === lastIdx) return { left: points[idx].x - width, right: points[idx].x };
    return { left: points[idx].x - width / 2, right: points[idx].x + width / 2 };
  };

  const selected = [];
  for (const idx of candidates) {
    const box = boxOf(idx);
    if (idx === lastIdx) {
      while (selected.length > 0 && box.left - boxOf(selected[selected.length - 1]).right < gap) {
        selected.pop();
      }
    }
    if (selected.length === 0) {
      selected.push(idx);
      continue;
    }
    const prev = boxOf(selected[selected.length - 1]);
    if (box.left - prev.right >= gap) selected.push(idx);
  }
  return new Set(selected);
}

export function AnimatedNumber({ value, suffix = "" }) {
  const prefersReduced = useReducedMotion();
  const [display, setDisplay] = useState(value);
  const prevRef = useRef(0);

  useEffect(() => {
    if (prefersReduced) {
      setDisplay(value);
      prevRef.current = value;
      return undefined;
    }
    const start = prevRef.current;
    const controls = animate(start, value, {
      duration: 0.45,
      ease: EASE,
      onUpdate: (latest) => setDisplay(Math.round(latest))
    });
    prevRef.current = value;
    return () => controls.stop();
  }, [value, prefersReduced]);

  return (
    <span>
      {display}
      {suffix}
    </span>
  );
}

export function LineChart({ data, emptyText }) {
  const prefersReduced = useReducedMotion();
  const [hoverKey, setHoverKey] = useState(null);

  if (!data || data.length === 0 || data.every((d) => d.value === 0)) {
    return <div className="chart-empty">{emptyText}</div>;
  }

  const width = 640;
  const height = 190;
  const pad = { top: 24, right: 16, bottom: 28, left: 40 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const maxVal = Math.max(...data.map((d) => d.value), 1);

  const points = data.map((d, idx) => {
    const x =
      data.length === 1
        ? pad.left + plotW / 2
        : pad.left + (idx / (data.length - 1)) * plotW;
    const y = pad.top + plotH - (d.value / maxVal) * plotH;
    return {
      ...d,
      x,
      y,
      dotColor: d.topCategory ? resolveColor(d.topCategory, idx) : "var(--chart-1)"
    };
  });

  const hoverIdx = hoverKey === null ? -1 : points.findIndex((p) => p.key === hoverKey);
  const pathD = points
    .map((p, idx) => `${idx === 0 ? "M" : "L"} ${p.x} ${p.y}`)
    .join(" ");
  const labelIndices = pickAxisLabelIndices(points, plotW);
  const active = hoverIdx >= 0 ? points[hoverIdx] : points[points.length - 1];
  const chartKey = `${data.length}-${data[0]?.key || ""}-${data[data.length - 1]?.key || ""}`;

  return (
    <div>
      <AnimatePresence mode="wait">
        <motion.div
          key={`${active.key}-${active.value}`}
          className="chart-readout"
          initial={prefersReduced ? false : { opacity: 0, y: 2 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.14 }}
          style={{ marginBottom: 6, display: "flex", alignItems: "center", gap: 6 }}
        >
          <span
            className="legend-dot"
            style={{ background: active.dotColor, display: "inline-block" }}
          />
          <span>
            {active.label}: {active.value} kunjungan
            {active.topCategory ? ` · dominan ${active.topCategory}` : ""}
          </span>
        </motion.div>
      </AnimatePresence>

      <svg
        key={chartKey}
        viewBox={`0 0 ${width} ${height}`}
        className="svg-chart"
        role="img"
        aria-label="Tren kunjungan"
      >
        {[0, 0.5, 1].map((ratio) => {
          const y = pad.top + plotH - ratio * plotH;
          const tick = Math.round(maxVal * ratio);
          return (
            <g key={ratio}>
              <line
                x1={pad.left}
                x2={width - pad.right}
                y1={y}
                y2={y}
                stroke="var(--chart-grid)"
                strokeWidth="1"
              />
              <text x={pad.left - 8} y={y + 3} textAnchor="end" className="axis-label">
                {tick}
              </text>
            </g>
          );
        })}

        {hoverIdx >= 0 && (
          <line
            x1={active.x}
            x2={active.x}
            y1={pad.top}
            y2={pad.top + plotH}
            stroke="var(--chart-crosshair, var(--border-strong))"
            strokeWidth="1"
            strokeDasharray="3 3"
          />
        )}

        {points.length === 1 && (
          <g>
            <line
              x1={pad.left}
              x2={width - pad.right}
              y1={points[0].y}
              y2={points[0].y}
              stroke="var(--chart-line, var(--chart-2))"
              strokeWidth="1.5"
              strokeDasharray="4 4"
              opacity="0.6"
            />
            <text
              x={points[0].x}
              y={points[0].y - 10}
              textAnchor="middle"
              className="axis-label"
            >
              {points[0].value}
            </text>
          </g>
        )}

        {points.length > 1 && (
          <motion.path
            key={chartKey}
            d={pathD}
            fill="none"
            stroke="var(--chart-line, var(--chart-2))"
            strokeWidth="1.75"
            strokeLinejoin="round"
            strokeLinecap="round"
            initial={prefersReduced ? false : { pathLength: 0, opacity: 0.4 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.55, ease: EASE }}
          />
        )}

        {points.map((p, idx) => {
          const showDot = p.value > 0 || points.length <= 16 || hoverIdx === idx;
          const anchor =
            points.length === 1
              ? "middle"
              : idx === 0
                ? "start"
                : idx === points.length - 1
                  ? "end"
                  : "middle";
          return (
            <g
              key={p.key}
              onMouseEnter={() => setHoverKey(p.key)}
              onMouseLeave={() => setHoverKey(null)}
            >
              <circle cx={p.x} cy={p.y} r="10" fill="transparent" />
              {showDot && (
                <motion.circle
                  cx={p.x}
                  cy={p.y}
                  r={hoverIdx === idx ? 5 : points.length === 1 ? 5 : 3.5}
                  fill={p.dotColor}
                  initial={prefersReduced ? false : { scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{
                    duration: 0.22,
                    delay: prefersReduced ? 0 : Math.min(idx * 0.015, 0.35),
                    ease: EASE
                  }}
                />
              )}
              {labelIndices.has(idx) && (
                <text x={p.x} y={height - 8} textAnchor={anchor} className="axis-label">
                  {p.label}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function BarChart({ data, emptyText, onSelect }) {
  const prefersReduced = useReducedMotion();

  if (!data || data.length === 0) {
    return <div className="chart-empty">{emptyText}</div>;
  }
  const maxVal = Math.max(...data.map((d) => d.value), 1);

  return (
    <div className="bar-list">
      {data.map((entry, idx) => {
        const pct = Math.max(4, Math.round((entry.value / maxVal) * 100));
        const categoryKey = entry.category || entry.item?.category || entry.label;
        const barColor = resolveColor(categoryKey, idx);
        const content = (
          <>
            <span className="bar-meta">
              <span className="bar-label" style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                <span className="legend-dot" style={{ background: barColor }} />
                <span>{entry.label}</span>
              </span>
              <span className="bar-count">
                <AnimatedNumber value={entry.value}/>
              </span>
            </span>
            <span className="bar-track">
              <motion.span
                className="bar-fill"
                style={{ background: barColor }}
                initial={prefersReduced ? false : { width: "0%" }}
                animate={{ width: `${pct}%` }}
                transition={{
                  duration: 0.42,
                  delay: prefersReduced ? 0 : idx * 0.04,
                  ease: EASE
                }}
              />
            </span>
          </>
        );

        if (onSelect && entry.item) {
          return (
            <motion.button
              key={entry.label}
              type="button"
              className="bar-row"
              onClick={() => onSelect(entry.item)}
              initial={prefersReduced ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22, delay: prefersReduced ? 0 : idx * 0.03 }}
            >
              {content}
            </motion.button>
          );
        }
        return (
          <motion.div
            key={entry.label}
            className="bar-row static"
            initial={prefersReduced ? false : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, delay: prefersReduced ? 0 : idx * 0.03 }}
          >
            {content}
          </motion.div>
        );
      })}
    </div>
  );
}

export function DonutChart({ data, totalLabel }) {
  const prefersReduced = useReducedMotion();
  const [hovered, setHovered] = useState(null);
  const total = data.reduce((sum, d) => sum + d.value, 0);

  if (total === 0) {
    return <div className="chart-empty">Belum ada data kategori.</div>;
  }

  const radius = 60;
  const strokeWidth = 18;
  const circumference = 2 * Math.PI * radius;

  const topItems = data.slice(0, 6);
  const restValue = data.slice(6).reduce((sum, d) => sum + d.value, 0);
  const chartData = restValue > 0 ? [...topItems, { label: "Lainnya", value: restValue }] : topItems;
  const segments = chartData.reduce((acc, item, idx) => {
    const start = acc.length ? acc[acc.length - 1].end : 0;
    const length = (item.value / total) * circumference;
    acc.push({
      ...item,
      length,
      start,
      end: start + length,
      color: item.label === "Lainnya" ? "#94a3b8" : resolveColor(item.label, idx),
      pct: Math.round((item.value / total) * 100)
    });
    return acc;
  }, []);

  const activeSeg = hovered ? segments.find((s) => s.label === hovered) : null;

  return (
    <div className="donut-layout">
      <div className="donut-stage">
        <svg viewBox="0 0 160 160" className="donut-svg" role="img" aria-label="Distribusi kategori">
          <g transform="rotate(-90 80 80)">
            {segments.map((seg, idx) => {
              const isDimmed = hovered && hovered !== seg.label;
              const isActive = hovered === seg.label;
              return (
                <motion.circle
                  key={seg.label}
                  cx="80"
                  cy="80"
                  r={radius}
                  fill="none"
                  stroke={seg.color}
                  strokeWidth={isActive ? strokeWidth + 3 : strokeWidth}
                  strokeDashoffset={-seg.start}
                  initial={
                    prefersReduced
                      ? false
                      : { strokeDasharray: `0 ${circumference}`, opacity: 0.3 }
                  }
                  animate={{
                    strokeDasharray: `${seg.length} ${circumference}`,
                    opacity: isDimmed ? 0.35 : 1
                  }}
                  transition={{
                    duration: 0.48,
                    delay: prefersReduced ? 0 : idx * 0.04,
                    ease: EASE
                  }}
                  style={{ cursor: "pointer" }}
                  onMouseEnter={() => setHovered(seg.label)}
                  onMouseLeave={() => setHovered(null)}
                />
              );
            })}
          </g>
          <text x="80" y="76" textAnchor="middle" className="donut-total">
            {activeSeg ? activeSeg.value : total}
          </text>
          <text x="80" y="94" textAnchor="middle" className="donut-sub">
            {activeSeg ? `${activeSeg.pct}%` : totalLabel}
          </text>
        </svg>

        <AnimatePresence>
          {activeSeg && (
            <motion.div
              className="donut-tooltip"
              initial={prefersReduced ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 2 }}
              transition={{ duration: 0.14 }}
            >
              <span className="legend-dot" style={{ background: activeSeg.color }} />
              <span className="donut-tooltip-name">{activeSeg.label}</span>
              <span className="donut-tooltip-val">
                {activeSeg.value} · {activeSeg.pct}%
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="donut-legend">
        {segments.map((seg, idx) => {
          const isDimmed = hovered && hovered !== seg.label;
          return (
            <motion.div
              key={seg.label}
              className={`legend-item ${hovered === seg.label ? "active" : ""}`}
              initial={prefersReduced ? false : { opacity: 0, x: -4 }}
              animate={{ opacity: isDimmed ? 0.45 : 1, x: 0 }}
              transition={{ duration: 0.22, delay: prefersReduced ? 0 : idx * 0.03 }}
              onMouseEnter={() => setHovered(seg.label)}
              onMouseLeave={() => setHovered(null)}
            >
              <span className="legend-left">
                <span className="legend-dot" style={{ background: seg.color }} />
                <span className="nav-item-text">{seg.label}</span>
              </span>
              <span className="legend-val">
                <AnimatedNumber value={seg.value}/> (<AnimatedNumber suffix="%" value={seg.pct}/>)
              </span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

export function TimeActivityChart({ buckets, hasActivity }) {
  const prefersReduced = useReducedMotion();
  const [hoverHour, setHoverHour] = useState(null);

  if (!hasActivity) {
    return <div className="chart-empty">Belum ada aktivitas berdasarkan waktu.</div>;
  }

  const width = 420;
  const height = 140;
  const pad = { top: 14, right: 8, bottom: 24, left: 26 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const maxVal = Math.max(...buckets.map((b) => b.value), 1);
  const slot = plotW / 24;
  const barW = Math.max(4, slot - 3);
  const active = hoverHour !== null ? buckets[hoverHour] : null;

  return (
    <div>
      <div className="chart-readout" style={{ marginBottom: 6 }}>
        {active
          ? `Pukul ${active.label}:00 - ${active.label}:59 · ${active.value} aktivitas${active.topCategory ? ` · ${active.topCategory}` : ""}`
          : "Arahkan kursor ke batang jam untuk detail"}
      </div>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="svg-chart"
        role="img"
        aria-label="Aktivitas berdasarkan waktu"
      >
        <line
          x1={pad.left}
          x2={width - pad.right}
          y1={pad.top + plotH}
          y2={pad.top + plotH}
          stroke="var(--chart-grid)"
          strokeWidth="1"
        />
        {buckets.map((b, i) => {
          const h = b.value > 0 ? Math.max(4, (b.value / maxVal) * plotH) : 2;
          const x = pad.left + i * slot + 1.5;
          const y = pad.top + plotH - h;
          const fill =
            b.value > 0
              ? b.topCategory
                ? resolveColor(b.topCategory, i)
                : hoverHour === i
                  ? "var(--chart-1)"
                  : "var(--chart-3)"
              : "var(--chart-grid)";
          return (
            <g
              key={b.label}
              onMouseEnter={() => setHoverHour(i)}
              onMouseLeave={() => setHoverHour(null)}
            >
              <motion.rect
                x={x}
                width={barW}
                rx="2"
                fill={fill}
                initial={prefersReduced ? false : { y: pad.top + plotH, height: 0 }}
                animate={{
                  y,
                  height: h,
                  opacity: hoverHour === null || hoverHour === i ? 1 : 0.55
                }}
                transition={{
                  duration: 0.35,
                  delay: prefersReduced ? 0 : i * 0.01,
                  ease: EASE
                }}
              />
              {(i === 0 || i === 6 || i === 12 || i === 18 || i === 23) && (
                <text x={x + barW / 2} y={height - 6} textAnchor="middle" className="axis-label">
                  {b.label}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
