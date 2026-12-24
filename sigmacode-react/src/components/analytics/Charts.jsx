import { useState } from "react";
import { getLanguageColor } from "../../data/languageMeta";

const FALLBACK_COLORS = [
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-5)",
  "var(--chart-6)"
];

function resolveColor(label, idx) {
  return getLanguageColor(label, FALLBACK_COLORS[idx % FALLBACK_COLORS.length]);
}

export function LineChart({ data, emptyText }) {
  const [hoverIdx, setHoverIdx] = useState(null);

  if (!data || data.length === 0 || data.every((d) => d.value === 0)) {
    return <div className="chart-empty">{emptyText}</div>;
  }

  const width = 640;
  const height = 190;
  const pad = { top: 16, right: 16, bottom: 28, left: 32 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const maxVal = Math.max(...data.map((d) => d.value), 1);

  const points = data.map((d, idx) => {
    const x =
      data.length === 1
        ? pad.left + plotW / 2
        : pad.left + (idx / (data.length - 1)) * plotW;
    const y = pad.top + plotH - (d.value / maxVal) * plotH;
    return { ...d, x, y, dotColor: d.topCategory ? resolveColor(d.topCategory, idx) : "var(--chart-1)" };
  });

  const polyline = points.map((p) => `${p.x},${p.y}`).join(" ");
  const step = Math.max(1, Math.ceil(points.length / 7));
  const active = hoverIdx !== null ? points[hoverIdx] : points[points.length - 1];

  return (
    <div>
      <div className="chart-readout" style={{ marginBottom: 6, display: "flex", alignItems: "center", gap: 6 }}>
        <span
          className="legend-dot"
          style={{ background: active.dotColor, display: "inline-block" }}
        />
        <span>
          {active.label}: {active.value} kunjungan
          {active.topCategory ? ` · dominan ${active.topCategory}` : ""}
        </span>
      </div>
      <svg viewBox={`0 0 ${width} ${height}`} className="svg-chart" role="img" aria-label="Tren kunjungan">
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
        {points.length > 1 && (
          <polyline
            fill="none"
            stroke="var(--chart-2)"
            strokeWidth="1.75"
            strokeLinejoin="round"
            strokeLinecap="round"
            points={polyline}
          />
        )}
        {points.map((p, idx) => {
          const showDot = p.value > 0 || points.length <= 16 || hoverIdx === idx;
          return (
            <g key={p.key} onMouseEnter={() => setHoverIdx(idx)} onMouseLeave={() => setHoverIdx(null)}>
              <circle cx={p.x} cy={p.y} r="10" fill="transparent" />
              {showDot && (
                <circle
                  cx={p.x}
                  cy={p.y}
                  r={hoverIdx === idx ? 4.5 : 3}
                  fill={p.dotColor}
                />
              )}
              {(idx % step === 0 || idx === points.length - 1) && (
                <text x={p.x} y={height - 8} textAnchor="middle" className="axis-label">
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
              <span className="bar-count">{entry.value}</span>
            </span>
            <span className="bar-track">
              <span className="bar-fill" style={{ width: `${pct}%`, background: barColor }} />
            </span>
          </>
        );

        if (onSelect && entry.item) {
          return (
            <button
              key={entry.label}
              type="button"
              className="bar-row"
              onClick={() => onSelect(entry.item)}
            >
              {content}
            </button>
          );
        }
        return (
          <div key={entry.label} className="bar-row static">
            {content}
          </div>
        );
      })}
    </div>
  );
}

export function DonutChart({ data, totalLabel }) {
  const total = data.reduce((sum, d) => sum + d.value, 0);
  if (total === 0) {
    return <div className="chart-empty">Belum ada data kategori.</div>;
  }

  const radius = 60;
  const strokeWidth = 18;
  const circumference = 2 * Math.PI * radius;

  const segments = data.reduce((acc, item, idx) => {
    const start = acc.length ? acc[acc.length - 1].end : 0;
    const length = (item.value / total) * circumference;
    acc.push({
      ...item,
      length,
      start,
      end: start + length,
      color: resolveColor(item.label, idx),
      pct: Math.round((item.value / total) * 100)
    });
    return acc;
  }, []);

  return (
    <div className="donut-layout">
      <svg viewBox="0 0 160 160" className="donut-svg" role="img" aria-label="Distribusi kategori">
        <g transform="rotate(-90 80 80)">
          {segments.map((seg) => (
            <circle
              key={seg.label}
              cx="80"
              cy="80"
              r={radius}
              fill="none"
              stroke={seg.color}
              strokeWidth={strokeWidth}
              strokeDasharray={`${seg.length} ${circumference}`}
              strokeDashoffset={-seg.start}
            />
          ))}
        </g>
        <text x="80" y="77" textAnchor="middle" className="donut-total">
          {total}
        </text>
        <text x="80" y="95" textAnchor="middle" className="donut-sub">
          {totalLabel}
        </text>
      </svg>

      <div className="donut-legend">
        {segments.slice(0, 6).map((seg) => (
          <div key={seg.label} className="legend-item">
            <span className="legend-left">
              <span className="legend-dot" style={{ background: seg.color }} />
              <span className="nav-item-text">{seg.label}</span>
            </span>
            <span className="legend-val">
              {seg.value} ({seg.pct}%)
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function TimeActivityChart({ buckets, hasActivity }) {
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
      <svg viewBox={`0 0 ${width} ${height}`} className="svg-chart" role="img" aria-label="Aktivitas berdasarkan waktu">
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
              <rect x={x} y={y} width={barW} height={h} rx="2" fill={fill} opacity={hoverHour === null || hoverHour === i ? 1 : 0.65} />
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
