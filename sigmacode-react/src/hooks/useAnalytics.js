import { useCallback, useRef } from "react";
import { useLocalStorage } from "./useLocalStorage";

const MAX_EVENTS = 1000;

function getClientId() {
  try {
    const existing = localStorage.getItem("sigmacode_client_id");
    if (existing) return existing;
    const generated =
      typeof crypto !== "undefined" && crypto.randomUUID
        ? crypto.randomUUID()
        : `local_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    localStorage.setItem("sigmacode_client_id", generated);
    return generated;
  } catch {
    return "local_session";
  }
}

export function useAnalytics() {
  const [events, setEvents] = useLocalStorage("sigmacode_analytics", []);
  const lastViewRef = useRef({ key: "", ts: 0 });
  const cidRef = useRef(null);

  const ensureCid = () => {
    if (!cidRef.current) cidRef.current = getClientId();
    return cidRef.current;
  };

  const pushEvent = useCallback(
    (entry) => {
      setEvents((prev) => {
        const list = Array.isArray(prev) ? prev : [];
        return [{ ...entry, ts: new Date().toISOString(), cid: ensureCid() }, ...list].slice(
          0,
          MAX_EVENTS
        );
      });
    },
    [setEvents]
  );

  const trackView = useCallback(
    (path, item = null) => {
      const key = item ? `doc:${item.slug}` : `page:${path}`;
      const now = Date.now();
      if (lastViewRef.current.key === key && now - lastViewRef.current.ts < 800) {
        return;
      }
      lastViewRef.current = { key, ts: now };
      if (item) {
        pushEvent({ type: "doc_view", path, slug: item.slug, category: item.category });
      } else {
        pushEvent({ type: "page_view", path, slug: null, category: null });
      }
    },
    [pushEvent]
  );

  const trackSearch = useCallback(
    (rawQuery, results) => {
      const query = String(rawQuery || "").trim().toLowerCase();
      if (query.length < 2) return;
      pushEvent({ type: "search", query, results: Number(results) || 0 });
    },
    [pushEvent]
  );

  const clearAnalytics = useCallback(() => {
    lastViewRef.current = { key: "", ts: 0 };
    setEvents([]);
  }, [setEvents]);

  return { events: Array.isArray(events) ? events : [], trackView, trackSearch, clearAnalytics };
}

export function buildDemoEvents(items = []) {
  const out = [];
  const now = new Date();
  const sampleQueries = ["flexbox", "grid", "html form", "css variables", "semantic", "margin"];
  const docPool = Array.isArray(items) ? items.filter((item) => item?.slug) : [];
  const atTime = (daysAgo, hour, minute = 0) => {
    const date = new Date(now);
    date.setDate(date.getDate() - daysAgo);
    date.setHours(hour, minute, 0, 0);
    if (date > now) {
      date.setHours(Math.max(0, now.getHours() - 1), 0, 0, 0);
    }
    return date;
  };

  for (let day = 0; day < 90; day += 1) {
    const visits = (day % 5 === 0 ? 4 : day % 3 === 0 ? 2 : 1) + (day < 14 ? 1 : 0);
    for (let v = 0; v < visits; v += 1) {
      const hour = (8 + day * 3 + v * 4) % 24;
      const date = atTime(day, hour, (v * 17) % 60);
      const cid = `demo_user_${(day + v) % 4}`;
      if (docPool.length > 0) {
        const picked = docPool[(day + v * 2) % docPool.length];
        out.push({
          type: "doc_view",
          path: picked.kind === "project" ? `/projects/${picked.slug}` : `/docs/${picked.slug}`,
          slug: picked.slug,
          category: picked.category,
          ts: date.toISOString(),
          cid,
          demo: true
        });
      } else {
        out.push({
          type: "page_view",
          path: "/overview",
          slug: null,
          category: null,
          ts: date.toISOString(),
          cid,
          demo: true
        });
      }
    }
    if (day % 4 === 0) {
      const qDate = atTime(day, (10 + day) % 24, 15);
      out.push({
        type: "search",
        query: sampleQueries[day % sampleQueries.length],
        results: (day % 4) + 1,
        ts: qDate.toISOString(),
        cid: `demo_user_${day % 3}`,
        demo: true
      });
    }
  }
  return out;
}

function startOfDay(date) {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
}

function startOfWeek(date) {
  const d = startOfDay(date);
  const day = d.getDay();
  d.setDate(d.getDate() - (day === 0 ? 6 : day - 1));
  return d;
}

function startOfMonth(date) {
  const d = startOfDay(date);
  d.setDate(1);
  return d;
}

function pad2(value) {
  return String(value).padStart(2, "0");
}

function formatDayKey(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}

function formatWeekKey(date) {
  return formatDayKey(startOfWeek(date));
}

function formatMonthKey(date) {
  const d = startOfDay(date);
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}`;
}

function buildBucketKeys(start, end, granularity) {
  const keys = [];
  if (granularity === "weekly") {
    const cursor = startOfWeek(start);
    const last = startOfWeek(end);
    while (cursor <= last) {
      keys.push(formatDayKey(cursor));
      cursor.setDate(cursor.getDate() + 7);
    }
    if (keys.length < 2) {
      const prev = startOfWeek(start);
      prev.setDate(prev.getDate() - 7);
      keys.unshift(formatDayKey(prev));
    }
    return keys;
  }
  if (granularity === "monthly") {
    const cursor = startOfMonth(start);
    const last = startOfMonth(end);
    while (cursor <= last) {
      keys.push(formatMonthKey(cursor));
      cursor.setMonth(cursor.getMonth() + 1);
    }
    if (keys.length < 2) {
      const prev = startOfMonth(start);
      prev.setMonth(prev.getMonth() - 1);
      keys.unshift(formatMonthKey(prev));
    }
    return keys;
  }
  const cursor = startOfDay(start);
  const last = startOfDay(end);
  while (cursor <= last) {
    keys.push(formatDayKey(cursor));
    cursor.setDate(cursor.getDate() + 1);
  }
  if (keys.length < 2) {
    const prev = startOfDay(start);
    prev.setDate(prev.getDate() - 1);
    keys.unshift(formatDayKey(prev));
  }
  return keys;
}

function shortBucketLabel(key, granularity) {
  if (granularity === "monthly") {
    const [y, m] = key.split("-");
    return `${m}/${y.slice(2)}`;
  }
  const [, m, d] = key.split("-");
  return `${d}/${m}`;
}

export function computeAnalytics({
  events = [],
  items = [],
  bookmarks = [],
  rangeDays = 30,
  granularity = "daily"
} = {}) {
  const now = new Date();
  const days = Math.max(1, Number(rangeDays) || 30);
  const start = startOfDay(now);
  start.setDate(start.getDate() - (days - 1));
  const cutoff = start.getTime();
  const end = now.getTime();
  const safeEvents = Array.isArray(events) ? events : [];
  const itemList = Array.isArray(items) ? items : [];
  const bookmarkList = Array.isArray(bookmarks) ? bookmarks : [];
  const filtered = safeEvents.filter((event) => {
    const ts = new Date(event?.ts).getTime();
    return Number.isFinite(ts) && ts >= cutoff && ts <= end;
  });
  const viewEvents = filtered.filter((e) => e.type === "page_view" || e.type === "doc_view");
  const docViews = filtered.filter((e) => e.type === "doc_view" && e.slug);
  const searchEvents = filtered.filter((e) => e.type === "search" && e.query);

  const uniqueVisitors = new Set(viewEvents.map((e) => e.cid || "local")).size;

  const bucketMap = new Map();
  const bucketCats = new Map();
  if (viewEvents.length > 0) {
    buildBucketKeys(start, now, granularity).forEach((key) => bucketMap.set(key, 0));
  }
  for (const ev of viewEvents) {
    const d = new Date(ev.ts);
    const key =
      granularity === "monthly"
        ? formatMonthKey(d)
        : granularity === "weekly"
          ? formatWeekKey(d)
          : formatDayKey(d);
    bucketMap.set(key, (bucketMap.get(key) || 0) + 1);
    if (ev.category) {
      const cMap = bucketCats.get(key) || new Map();
      cMap.set(ev.category, (cMap.get(ev.category) || 0) + 1);
      bucketCats.set(key, cMap);
    }
  }
  const trend = Array.from(bucketMap.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, value]) => {
      const cMap = bucketCats.get(key);
      let topCategory = null;
      if (cMap) {
        topCategory = Array.from(cMap.entries()).sort((a, b) => b[1] - a[1])[0]?.[0] || null;
      }
      return {
        key,
        label: shortBucketLabel(key, granularity),
        value,
        topCategory
      };
    });

  const docCountMap = new Map();
  for (const ev of docViews) {
    docCountMap.set(ev.slug, (docCountMap.get(ev.slug) || 0) + 1);
  }
  const topDocs = Array.from(docCountMap.entries())
    .map(([slug, value]) => {
      const found = itemList.find((item) => item.slug === slug);
      return found ? { item: found, category: found.category, label: found.title, value } : null;
    })
    .filter(Boolean)
    .sort((a, b) => b.value - a.value)
    .slice(0, 6);

  const catMap = new Map();
  for (const item of itemList) {
    catMap.set(item.category, (catMap.get(item.category) || 0) + 1);
  }
  const categoryDistribution = Array.from(catMap.entries())
    .map(([label, value]) => ({ label, value }))
    .sort((a, b) => b.value - a.value);

  const timeBuckets = Array.from({ length: 24 }, (_, hour) => ({
    hour,
    label: String(hour).padStart(2, "0"),
    value: 0,
    cats: {},
    topCategory: null
  }));
  for (const ev of filtered) {
    const h = new Date(ev.ts).getHours();
    if (h >= 0 && h < 24) {
      timeBuckets[h].value += 1;
      if (ev.category) {
        timeBuckets[h].cats[ev.category] = (timeBuckets[h].cats[ev.category] || 0) + 1;
      }
    }
  }
  for (const b of timeBuckets) {
    const sorted = Object.entries(b.cats).sort((a, c) => c[1] - a[1]);
    b.topCategory = sorted[0]?.[0] || null;
  }

  const searchMap = new Map();
  for (const ev of searchEvents) {
    const prev = searchMap.get(ev.query) || { query: ev.query, count: 0, results: ev.results, lastTs: ev.ts };
    searchMap.set(ev.query, {
      query: ev.query,
      count: prev.count + 1,
      results: prev.lastTs >= ev.ts ? prev.results : ev.results,
      lastTs: prev.lastTs >= ev.ts ? prev.lastTs : ev.ts
    });
  }
  const searchLogs = Array.from(searchMap.values())
    .sort((a, b) => b.count - a.count || b.lastTs.localeCompare(a.lastTs))
    .slice(0, 8);

  const savedItems = itemList.filter((item) => bookmarkList.includes(item.id));
  const bmCatMap = new Map();
  for (const item of savedItems) {
    bmCatMap.set(item.category, (bmCatMap.get(item.category) || 0) + 1);
  }
  const bookmarkBreakdown = Array.from(bmCatMap.entries())
    .map(([label, value]) => ({ label, value }))
    .sort((a, b) => b.value - a.value);

  return {
    totalDocs: itemList.length,
    totalViews: viewEvents.length,
    uniqueVisitors,
    totalSearches: searchEvents.length,
    totalBookmarks: savedItems.length,
    trend,
    topDocs,
    categoryDistribution,
    timeBuckets,
    hasTimeActivity: filtered.length > 0,
    searchLogs,
    bookmarkBreakdown
  };
}
