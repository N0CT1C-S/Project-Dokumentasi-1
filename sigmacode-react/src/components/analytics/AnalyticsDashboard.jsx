import { useMemo, useState } from "react";
import {
  Activity,
  BookOpen,
  Bookmark,
  Info,
  RotateCcw,
  Users
} from "lucide-react";
import { buildDemoEvents, computeAnalytics } from "../../hooks/useAnalytics";
import { motion } from "framer-motion";
import { AnimatedNumber, BarChart, DonutChart, LineChart, TimeActivityChart } from "./Charts";

export function AnalyticsDashboard({
  events,
  items,
  bookmarks,
  onSelectItem,
  onClearAnalytics
}) {
  const [rangeDays, setRangeDays] = useState(30);
  const [granularity, setGranularity] = useState("daily");
  const [demoMode, setDemoMode] = useState(false);

  const demoEvents = useMemo(() => (demoMode ? buildDemoEvents(items) : []), [demoMode, items]);
  const activeEvents = demoMode ? demoEvents : events;

  const stats = useMemo(
    () =>
      computeAnalytics({
        events: activeEvents,
        items,
        bookmarks,
        rangeDays,
        granularity
      }),
    [activeEvents, items, bookmarks, rangeDays, granularity]
  );

  return (
    <section className="analytics-wrap">
      <div className="analytics-controls">
        <div className="analytics-control-group">
          <div className="seg-group" role="group" aria-label="Rentang waktu">
            {[7, 30, 90].map((d) => (
              <button
                key={d}
                type="button"
                className={`seg-btn ${rangeDays === d ? "active" : ""}`}
                onClick={() => setRangeDays(d)}
              >
                {d} Hari
              </button>
            ))}
          </div>

          <div className="seg-group" role="group" aria-label="Granularitas tren">
            {[
              { id: "daily", label: "Harian" },
              { id: "weekly", label: "Mingguan" },
              { id: "monthly", label: "Bulanan" }
            ].map((g) => (
              <button
                key={g.id}
                type="button"
                className={`seg-btn ${granularity === g.id ? "active" : ""}`}
                onClick={() => setGranularity(g.id)}
              >
                {g.label}
              </button>
            ))}
          </div>
        </div>

        <div className="analytics-control-group">
          <button
            type="button"
            className={`icon-btn ${demoMode ? "active" : ""}`}
            onClick={() => setDemoMode((v) => !v)}
          >
            <span>{demoMode ? "Kembali ke Data Aktual" : "Contoh Demo"}</span>
          </button>

          {!demoMode && events.length > 0 && (
            <button
              type="button"
              className="icon-btn"
              onClick={onClearAnalytics}
              title="Reset data tracking lokal"
            >
              <RotateCcw size={13} strokeWidth={1.75} />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      <div className={`analytics-note ${demoMode ? "demo" : ""}`}>
        <span className="analytics-note-left">
          <Info size={13} strokeWidth={1.75} />
          {demoMode ? (
            <span>
              Menampilkan data simulasi terpisah untuk pratinjau grafik. Tidak disimpan ke riwayat aktual.
            </span>
          ) : (
            <span>
              Data kunjungan & pencarian dicatat lokal di browser ini (<code>localStorage</code>) karena backend belum tersedia.
            </span>
          )}
        </span>
        {demoMode && <span className="demo-tag">DATA DEMO</span>}
      </div>

      <motion.div className="metrics-grid" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.22 }}>
        <div className="metric-card">
          <div className="metric-head">
            <span>Total Dokumentasi</span>
            <BookOpen size={14} strokeWidth={1.75} />
          </div>
          <span className="metric-val"><AnimatedNumber value={stats.totalDocs} /></span>
          <span className="metric-sub">{stats.categoryDistribution.length} kategori aktif</span>
        </div>

        <div className="metric-card">
          <div className="metric-head">
            <span>Total Kunjungan</span>
            <Activity size={14} strokeWidth={1.75} />
          </div>
          <span className="metric-val"><AnimatedNumber value={stats.totalViews} /></span>
          <span className="metric-sub">{rangeDays} hari terakhir</span>
        </div>

        <div className="metric-card">
          <div className="metric-head">
            <span>Pengunjung Unik</span>
            <Users size={14} strokeWidth={1.75} />
          </div>
          <span className="metric-val"><AnimatedNumber value={stats.uniqueVisitors} /></span>
          <span className="metric-sub">ID lokal browser</span>
        </div>

        <div className="metric-card">
          <div className="metric-head">
            <span>Bookmarks</span>
            <Bookmark size={14} strokeWidth={1.75} />
          </div>
          <span className="metric-val"><AnimatedNumber value={stats.totalBookmarks} /></span>
          <span className="metric-sub">{stats.totalSearches} pencarian tercatat</span>
        </div>
      </motion.div>

      <div className="charts-grid">
        <div className="chart-card wide">
          <div className="chart-head">
            <h2 className="chart-title">Tren Kunjungan</h2>
          </div>
          <LineChart
            data={stats.trend}
            emptyText="Belum ada data kunjungan pada rentang waktu ini."
          />
        </div>

        <div className="chart-card">
          <div className="chart-head">
            <h2 className="chart-title">Dokumentasi Paling Sering Dibuka</h2>
          </div>
          <BarChart
            data={stats.topDocs}
            emptyText="Belum ada artikel yang dibuka pada rentang ini."
            onSelect={onSelectItem}
          />
        </div>

        <div className="chart-card">
          <div className="chart-head">
            <h2 className="chart-title">Distribusi Kategori</h2>
          </div>
          <DonutChart data={stats.categoryDistribution} totalLabel="dokumen" />
        </div>

        <div className="chart-card">
          <div className="chart-head">
            <h2 className="chart-title">Aktivitas Berdasarkan Waktu</h2>
          </div>
          <TimeActivityChart buckets={stats.timeBuckets} hasActivity={stats.hasTimeActivity} />
        </div>

        <div className="chart-card">
          <div className="chart-head">
            <h2 className="chart-title">Aktivitas Pencarian</h2>
          </div>
          {stats.searchLogs.length === 0 ? (
            <div className="chart-empty">Belum ada aktivitas pencarian tercatat.</div>
          ) : (
            <div className="search-log-list">
              {stats.searchLogs.map((log) => (
                <div key={log.query} className="search-log-row">
                  <span className="search-log-query">{log.query}</span>
                  <span className="search-log-meta">
                    {log.count}x · {log.results} hasil
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="chart-card wide">
          <div className="chart-head">
            <h2 className="chart-title">Statistik Bookmark per Kategori</h2>
          </div>
          <BarChart
            data={stats.bookmarkBreakdown}
            emptyText="Belum ada dokumentasi yang disimpan ke bookmark."
          />
        </div>
      </div>
    </section>
  );
}
