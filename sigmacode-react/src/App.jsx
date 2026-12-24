import { useEffect, useMemo, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Bookmark,
  BookmarkCheck,
  Calendar,
  Clock,
  Folder,
  Info,
  LayoutGrid,
  List
} from "lucide-react";
import { docCategories, projectCategories, slugifyCategory } from "./data/categories";
import { allItems, articles, projects } from "./data/items";
import { loadDocContent } from "./data/docLoader";
import { extractHeadings } from "./utils/markdown";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { useTheme } from "./hooks/useTheme";
import { useRouter } from "./hooks/useRouter";
import { Sidebar } from "./components/layout/Sidebar";
import { TopBar } from "./components/layout/TopBar";
import { ContextPanel } from "./components/layout/ContextPanel";
import { CommandPalette } from "./components/search/CommandPalette";
import { MarkdownRenderer } from "./components/docs/MarkdownRenderer";
import { Skeleton } from "./components/ui/Skeleton";

function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString("id-ID", {
    year: "numeric",
    month: "short",
    day: "numeric"
  });
}

function migrateBookmarks(raw) {
  if (!Array.isArray(raw)) return [];
  return [
    ...new Set(
      raw.map((entry) => {
        if (typeof entry === "string" && entry.includes(":")) return entry;
        const num = Number(entry);
        return num === 7 ? "project:7" : `article:${num}`;
      })
    )
  ];
}

function itemPath(item) {
  return item.kind === "project" ? `/projects/${item.slug}` : `/docs/${item.slug}`;
}

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const { path, navigate } = useRouter();
  const [bookmarks, setBookmarks] = useLocalStorage("sigmacode_saved", [], migrateBookmarks);
  const [recentIds, setRecentIds] = useLocalStorage("sigmacode_recent", []);
  const [sortBy, setSortBy] = useState("newest");
  const [viewMode, setViewMode] = useState("list");
  const [sidebarOpen, setSidebarOpen] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth > 768 : true
  );
  const [contextOpen, setContextOpen] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth > 1024 : true
  );
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [docState, setDocState] = useState({ status: "idle", content: "" });
  const [activeHeadingId, setActiveHeadingId] = useState("");

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 260, damping: 34, restDelta: 0.001 });

  const activeItem = useMemo(() => {
    if (path.startsWith("/projects/")) {
      const slug = path.replace("/projects/", "");
      return projects.find((p) => p.slug === slug) || null;
    }
    if (path.startsWith("/docs/")) {
      const slug = path.replace("/docs/", "");
      return articles.find((a) => a.slug === slug) || null;
    }
    return null;
  }, [path]);

  useEffect(() => {
    if (!activeItem) {
      setDocState({ status: "idle", content: "" });
      setActiveHeadingId("");
      return;
    }
    let cancelled = false;
    setDocState({ status: "loading", content: "" });
    loadDocContent(activeItem.slug).then((result) => {
      if (!cancelled) setDocState(result);
    });
    return () => {
      cancelled = true;
    };
  }, [activeItem]);

  const headings = useMemo(
    () => (docState.status === "ok" ? extractHeadings(docState.content) : []),
    [docState]
  );

  useEffect(() => {
    if (headings.length === 0) {
      setActiveHeadingId("");
      return;
    }
    setActiveHeadingId(headings[0].id);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target?.id) setActiveHeadingId(visible[0].target.id);
      },
      { rootMargin: "-64px 0px -65% 0px", threshold: 0.1 }
    );
    headings.forEach((h) => {
      const el = document.getElementById(h.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [headings]);

  useEffect(() => {
    if (!activeItem) return;
    setRecentIds((prev) => [activeItem.id, ...prev.filter((id) => id !== activeItem.id)].slice(0, 8));
  }, [activeItem, setRecentIds]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      } else if (
        e.key === "/" &&
        !paletteOpen &&
        !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)
      ) {
        e.preventDefault();
        setPaletteOpen(true);
      } else if (e.key === "Escape") {
        setPaletteOpen(false);
        if (window.innerWidth <= 768) setSidebarOpen(false);
        if (window.innerWidth <= 1024) setContextOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [paletteOpen]);

  const handleNavigate = (target) => {
    navigate(target);
    if (window.innerWidth <= 768) setSidebarOpen(false);
  };

  const handleSelectItem = (item) => {
    handleNavigate(itemPath(item));
  };

  const handleJumpHeading = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveHeadingId(id);
    }
    if (window.innerWidth <= 1024) setContextOpen(false);
  };

  const toggleSave = (id) => {
    setBookmarks((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const sortItems = (list) =>
    [...list].sort((a, b) => {
      if (sortBy === "oldest") return new Date(a.date) - new Date(b.date);
      if (sortBy === "title") return a.title.localeCompare(b.title);
      return new Date(b.date) - new Date(a.date);
    });

  const relatedItems = useMemo(() => {
    if (!activeItem) return [];
    return allItems
      .filter(
        (candidate) =>
          candidate.id !== activeItem.id &&
          candidate.tags.some((tag) => activeItem.tags.includes(tag))
      )
      .slice(0, 4);
  }, [activeItem]);

  const recentItems = useMemo(
    () => recentIds.map((id) => allItems.find((item) => item.id === id)).filter(Boolean),
    [recentIds]
  );

  const bookmarkedItems = useMemo(
    () => allItems.filter((item) => bookmarks.includes(item.id)),
    [bookmarks]
  );

  const routeView = useMemo(() => {
    if (activeItem) {
      return {
        type: "detail",
        title: activeItem.title,
        subtitle: activeItem.excerpt
      };
    }
    if (path === "/projects") {
      return {
        type: "list",
        title: "Projects",
        subtitle: "Dokumentasi project IT dan eksperimen teknis.",
        items: sortItems(projects),
        emptyText: "Belum ada project pada daftar ini."
      };
    }
    if (path === "/docs") {
      return {
        type: "list",
        title: "Knowledge Base",
        subtitle: "Catatan teknis, panduan, dan referensi pembelajaran.",
        items: sortItems(articles),
        emptyText: "Belum ada artikel pada daftar ini."
      };
    }
    if (path === "/bookmarks") {
      return {
        type: "list",
        title: "Bookmarks",
        subtitle: "Daftar materi dan project yang disimpan.",
        items: sortItems(bookmarkedItems),
        emptyText: "Belum ada materi yang disimpan ke bookmark."
      };
    }
    if (path === "/recent") {
      return {
        type: "list",
        title: "Recently Viewed",
        subtitle: "Riwayat dokumen yang terakhir dibuka.",
        items: recentItems,
        emptyText: "Belum ada riwayat dokumen yang dibuka."
      };
    }
    if (path.startsWith("/category/")) {
      const [, , group, catSlug] = path.split("/");
      const pool = group === "projects" ? projectCategories : docCategories;
      const source = group === "projects" ? projects : articles;
      const label = pool.find((name) => slugifyCategory(name) === catSlug) || catSlug;
      const matched = source.filter(
        (item) => slugifyCategory(item.category) === catSlug
      );
      return {
        type: "list",
        title: label,
        subtitle: group === "projects" ? "Kategori Project" : "Kategori Knowledge Base",
        items: sortItems(matched),
        emptyText: `Belum ada dokumen di kategori ${label}.`
      };
    }
    return {
      type: "overview",
      title: "Overview",
      subtitle: "Ringkasan dokumentasi IT dan catatan teknis SigmaCode."
    };
  }, [activeItem, path, sortBy, bookmarkedItems, recentItems]);

  const breadcrumbs = useMemo(() => {
    const base = [{ label: "SigmaCode", to: "/overview" }];
    if (activeItem) {
      base.push({
        label: activeItem.kind === "project" ? "Projects" : "Knowledge Base",
        to: activeItem.kind === "project" ? "/projects" : "/docs"
      });
      base.push({ label: activeItem.title, to: itemPath(activeItem) });
      return base;
    }
    if (path.startsWith("/category/")) {
      const group = path.split("/")[2];
      base.push({
        label: group === "projects" ? "Projects" : "Knowledge Base",
        to: group === "projects" ? "/projects" : "/docs"
      });
    }
    base.push({ label: routeView.title, to: path });
    return base;
  }, [activeItem, path, routeView.title]);

  const renderCollection = (list, emptyText) => {
    if (list.length === 0) {
      return (
        <div className="empty-state">
          <span className="empty-title">Kosong</span>
          <span className="empty-desc">{emptyText}</span>
        </div>
      );
    }

    if (viewMode === "grid") {
      return (
        <div className="doc-grid">
          {list.map((item) => {
            const saved = bookmarks.includes(item.id);
            return (
              <article
                key={item.id}
                className="doc-card"
                onClick={() => handleSelectItem(item)}
              >
                <div>
                  <div className="doc-card-top">
                    <span className="doc-badge">{item.category}</span>
                    <button
                      type="button"
                      className={`bookmark-btn ${saved ? "saved" : ""}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleSave(item.id);
                      }}
                      aria-label="Simpan bookmark"
                    >
                      {saved ? (
                        <BookmarkCheck size={15} strokeWidth={1.75} />
                      ) : (
                        <Bookmark size={15} strokeWidth={1.75} />
                      )}
                    </button>
                  </div>
                  <h2 className="doc-card-title">{item.title}</h2>
                  <p className="doc-card-excerpt">{item.excerpt}</p>
                </div>
                <div className="doc-card-footer">
                  <span>
                    <Calendar size={12} strokeWidth={1.75} />
                    {formatDate(item.date)}
                  </span>
                  <span>
                    <Clock size={12} strokeWidth={1.75} />
                    {item.readTime}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      );
    }

    return (
      <div className="doc-list">
        {list.map((item) => {
          const saved = bookmarks.includes(item.id);
          const Icon = item.kind === "project" ? Folder : BookOpen;
          return (
            <div
              key={item.id}
              className="doc-row"
              onClick={() => handleSelectItem(item)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && handleSelectItem(item)}
            >
              <div className="doc-row-main">
                <span className="doc-row-icon">
                  <Icon size={14} strokeWidth={1.75} />
                </span>
                <span className="doc-row-title">{item.title}</span>
              </div>
              <div className="doc-row-right">
                <span className="doc-badge">{item.category}</span>
                <span className="doc-row-meta">{formatDate(item.date)}</span>
                <button
                  type="button"
                  className={`bookmark-btn ${saved ? "saved" : ""}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleSave(item.id);
                  }}
                  aria-label="Simpan bookmark"
                >
                  {saved ? (
                    <BookmarkCheck size={14} strokeWidth={1.75} />
                  ) : (
                    <Bookmark size={14} strokeWidth={1.75} />
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="app-shell">
      {activeItem && <motion.div className="reading-progress" style={{ scaleX }} />}

      {sidebarOpen && (
        <div
          className="mobile-backdrop"
          style={{ display: window.innerWidth <= 768 ? "block" : "none" }}
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <Sidebar
        open={sidebarOpen}
        path={path}
        onNavigate={handleNavigate}
        onOpenPalette={() => setPaletteOpen(true)}
        onCloseMobile={() => setSidebarOpen(false)}
        theme={theme}
        onToggleTheme={toggleTheme}
        bookmarkCount={bookmarkedItems.length}
        recentCount={recentItems.length}
        projects={projects}
        articles={articles}
      />

      <div className="workspace">
        <TopBar
          breadcrumbs={breadcrumbs}
          sidebarOpen={sidebarOpen}
          contextOpen={contextOpen}
          hasContext={Boolean(activeItem)}
          onToggleSidebar={() => setSidebarOpen((v) => !v)}
          onToggleContext={() => setContextOpen((v) => !v)}
          onOpenPalette={() => setPaletteOpen(true)}
          onNavigate={handleNavigate}
        />

        <div className="workspace-body">
          <main className="main-content">
            <motion.div
              key={path}
              className="page-inner"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            >
              {routeView.type === "overview" && (
                <>
                  <div className="page-header">
                    <div>
                      <h1 className="page-title">{routeView.title}</h1>
                      <p className="page-subtitle">{routeView.subtitle}</p>
                    </div>
                  </div>

                  <div className="overview-meta">
                    <span className="overview-meta-item">
                      <Folder size={13} strokeWidth={1.75} />
                      <strong>{projects.length}</strong> Projects
                    </span>
                    <span className="overview-meta-item">
                      <BookOpen size={13} strokeWidth={1.75} />
                      <strong>{articles.length}</strong> Artikel
                    </span>
                    <span className="overview-meta-item">
                      <Bookmark size={13} strokeWidth={1.75} />
                      <strong>{bookmarkedItems.length}</strong> Bookmarks
                    </span>
                  </div>

                  <section className="section-block">
                    <div className="section-head">
                      <h2 className="section-title">Projects</h2>
                      <button
                        type="button"
                        className="text-link"
                        onClick={() => handleNavigate("/projects")}
                      >
                        <span>Lihat semua</span>
                        <ArrowRight size={13} strokeWidth={1.75} />
                      </button>
                    </div>
                    {renderCollection(sortItems(projects), "")}
                  </section>

                  {recentItems.length > 0 && (
                    <section className="section-block">
                      <div className="section-head">
                        <h2 className="section-title">Recently Viewed</h2>
                        <button
                          type="button"
                          className="text-link"
                          onClick={() => handleNavigate("/recent")}
                        >
                          <span>Semua</span>
                          <ArrowRight size={13} strokeWidth={1.75} />
                        </button>
                      </div>
                      {renderCollection(recentItems.slice(0, 3), "")}
                    </section>
                  )}

                  <section className="section-block">
                    <div className="section-head">
                      <h2 className="section-title">Dokumentasi Terbaru</h2>
                      <button
                        type="button"
                        className="text-link"
                        onClick={() => handleNavigate("/docs")}
                      >
                        <span>Lihat semua</span>
                        <ArrowRight size={13} strokeWidth={1.75} />
                      </button>
                    </div>
                    {renderCollection(sortItems(articles), "")}
                  </section>
                </>
              )}

              {routeView.type === "list" && (
                <>
                  <div className="page-header">
                    <div>
                      <h1 className="page-title">{routeView.title}</h1>
                      <p className="page-subtitle">{routeView.subtitle}</p>
                    </div>

                    <div className="page-toolbar">
                      <select
                        className="select"
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        aria-label="Urutkan"
                      >
                        <option value="newest">Terbaru</option>
                        <option value="oldest">Terlama</option>
                        <option value="title">A - Z</option>
                      </select>

                      <div className="view-switch">
                        <button
                          type="button"
                          className={`view-btn ${viewMode === "list" ? "active" : ""}`}
                          onClick={() => setViewMode("list")}
                          aria-label="Tampilan baris"
                        >
                          {viewMode === "list" && <span className="view-thumb" />}
                          <span className="view-fg">
                            <List size={13} strokeWidth={1.75} />
                          </span>
                        </button>
                        <button
                          type="button"
                          className={`view-btn ${viewMode === "grid" ? "active" : ""}`}
                          onClick={() => setViewMode("grid")}
                          aria-label="Tampilan grid"
                        >
                          {viewMode === "grid" && <span className="view-thumb" />}
                          <span className="view-fg">
                            <LayoutGrid size={13} strokeWidth={1.75} />
                          </span>
                        </button>
                      </div>
                    </div>
                  </div>

                  {renderCollection(routeView.items, routeView.emptyText)}
                </>
              )}

              {routeView.type === "detail" && activeItem && (
                <article className="prose">
                  <button
                    type="button"
                    className="detail-back"
                    onClick={() =>
                      handleNavigate(activeItem.kind === "project" ? "/projects" : "/docs")
                    }
                    style={{ marginBottom: 16 }}
                  >
                    <ArrowLeft size={14} strokeWidth={1.75} />
                    <span>
                      Kembali ke {activeItem.kind === "project" ? "Projects" : "Knowledge Base"}
                    </span>
                  </button>

                  <h1>{activeItem.title}</h1>

                  <div className="detail-meta" style={{ marginBottom: 20 }}>
                    <span className="doc-badge">{activeItem.category}</span>
                    <span>
                      <Calendar size={13} strokeWidth={1.75} />
                      {formatDate(activeItem.date)}
                    </span>
                    <span>
                      <Clock size={13} strokeWidth={1.75} />
                      {activeItem.readTime}
                    </span>
                  </div>

                  {docState.status === "loading" && <Skeleton />}

                  {docState.status === "ok" && docState.content.trim().length > 0 && (
                    <MarkdownRenderer content={docState.content} />
                  )}

                  {(docState.status === "missing" ||
                    (docState.status === "ok" && docState.content.trim().length === 0)) && (
                    <>
                      <p>{activeItem.excerpt}</p>
                      <p>{activeItem.content}</p>
                      <div className="detail-notice" style={{ marginTop: 24 }}>
                        <Info size={16} strokeWidth={1.75} style={{ flexShrink: 0, marginTop: 2 }} />
                        <span>
                          File <code>src/data/docs/{activeItem.slug}.md</code> belum tersedia. Jalankan <code>node scripts/migrate-legacy.mjs</code> dari folder <code>sigmacode-react</code> untuk mengonversi <code>project-2/{activeItem.legacyFile}</code>.
                        </span>
                      </div>
                    </>
                  )}
                </article>
              )}
            </motion.div>
          </main>

          <ContextPanel
            open={contextOpen}
            onClose={() => setContextOpen(false)}
            activeItem={activeItem}
            relatedItems={relatedItems}
            isSaved={activeItem ? bookmarks.includes(activeItem.id) : false}
            onToggleSave={toggleSave}
            onSelectItem={handleSelectItem}
            headings={headings}
            activeHeadingId={activeHeadingId}
            onJumpHeading={handleJumpHeading}

          />
        </div>
      </div>

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        items={allItems}
        onSelectItem={handleSelectItem}
        onNavigate={handleNavigate}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
    </div>
  );
}
