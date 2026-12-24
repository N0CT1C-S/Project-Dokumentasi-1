import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import {
  ArrowUpRight,
  BookOpen,
  Bookmark,
  BookmarkCheck,
  Calendar,
  Clock,
  Folder,
  LayoutGrid,
  List,
  Menu,
  MoonStar,
  RotateCcw,
  Search,
  SunMedium,
  Tag,
  X
} from "lucide-react";
import { allTags, categories, posts } from "./data/posts";

function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString("id-ID", {
    year: "numeric",
    month: "short",
    day: "numeric"
  });
}

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "dark");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Semua");
  const [selectedTags, setSelectedTags] = useState([]);
  const [sortBy, setSortBy] = useState("newest");
  const [viewMode, setViewMode] = useState("grid");
  const [onlySaved, setOnlySaved] = useState(false);
  const [savedIds, setSavedIds] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("sigmacode_saved") || "[]");
    } catch {
      return [];
    }
  });
  const [menuOpen, setMenuOpen] = useState(false);
  const [activePost, setActivePost] = useState(null);
  const searchRef = useRef(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("sigmacode_saved", JSON.stringify(savedIds));
  }, [savedIds]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchRef.current?.focus();
      } else if (e.key === "/" && document.activeElement?.tagName !== "INPUT") {
        e.preventDefault();
        searchRef.current?.focus();
      } else if (e.key === "Escape") {
        setActivePost(null);
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const toggleTag = (tag) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const toggleSave = (e, id) => {
    e.stopPropagation();
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const resetFilters = () => {
    setQuery("");
    setCategory("Semua");
    setSelectedTags([]);
    setOnlySaved(false);
    setSortBy("newest");
  };

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = posts.filter((post) => {
      if (onlySaved && !savedIds.includes(post.id)) return false;
      if (
        category !== "Semua" &&
        post.category.toLowerCase() !== category.toLowerCase() &&
        !post.tags.some((t) => t.toLowerCase() === category.toLowerCase())
      ) {
        return false;
      }
      if (
        selectedTags.length > 0 &&
        !selectedTags.every((t) => post.tags.includes(t))
      ) {
        return false;
      }
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q))
      );
    });

    return [...list].sort((a, b) => {
      if (sortBy === "oldest") return new Date(a.date) - new Date(b.date);
      if (sortBy === "title") return a.title.localeCompare(b.title);
      return new Date(b.date) - new Date(a.date);
    });
  }, [query, category, selectedTags, sortBy, onlySaved, savedIds]);

  const hasFilters = query || category !== "Semua" || selectedTags.length > 0 || onlySaved;

  return (
    <div>
      <motion.div className="progress-bar" style={{ scaleX }} />

      <header className="navbar">
        <div className="container nav-inner">
          <a href="#top" className="logo">
            <span className="logo-mark">Σ</span>
            <span>SigmaCode</span>
          </a>

          <nav className="nav-links desktop-only">
            {["Semua", "HTML", "CSS", "JavaScript"].map((item) => {
              const active = category === item;
              return (
                <a
                  key={item}
                  href="#docs"
                  className={active ? "active" : ""}
                  onClick={() => setCategory(item)}
                >
                  {active && (
                    <motion.span
                      layoutId="navPill"
                      className="nav-pill-bg"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  {item === "Semua" ? "Dokumentasi" : item}
                </a>
              );
            })}
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className={`icon-btn ${onlySaved ? "active" : ""}`}
              onClick={() => setOnlySaved((v) => !v)}
              aria-label="Materi tersimpan"
            >
              <Bookmark size={15} />
              <span>{savedIds.length}</span>
            </button>

            <button
              type="button"
              className="theme-switch"
              onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
              aria-label="Ganti tema"
            >
              <span className={theme === "light" ? "switch-item active" : "switch-item"}>
                {theme === "light" && (
                  <motion.span
                    layoutId="themeThumb"
                    className="switch-thumb"
                    transition={{ type: "spring", stiffness: 450, damping: 32 }}
                  />
                )}
                <SunMedium size={14} />
              </span>
              <span className={theme === "dark" ? "switch-item active" : "switch-item"}>
                {theme === "dark" && (
                  <motion.span
                    layoutId="themeThumb"
                    className="switch-thumb"
                    transition={{ type: "spring", stiffness: 450, damping: 32 }}
                  />
                )}
                <MoonStar size={14} />
              </span>
            </button>

            <button
              type="button"
              className="icon-btn mobile-only"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Menu"
            >
              {menuOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              className="mobile-drawer"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
            >
              {["Semua", "HTML", "CSS", "JavaScript"].map((item) => (
                <a
                  key={item}
                  href="#docs"
                  onClick={() => {
                    setCategory(item);
                    setMenuOpen(false);
                  }}
                >
                  {item === "Semua" ? "Dokumentasi" : item}
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="container" id="top">
        <section className="hero">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
          >
            <div className="hero-badge">
              <BookOpen size={13} />
              <span>{posts.length} Modul Terstruktur</span>
            </div>
            <h1>Dokumentasi Web yang Bersih dan Terukur.</h1>
            <p>
              Kumpulan catatan HTML, CSS, dan JavaScript untuk membangun layout responsif, animasi halus, dan antarmuka modern.
            </p>

            <div className="search-row">
              <div className="search-box">
                <Search size={16} className="search-icon" />
                <input
                  ref={searchRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Cari tutorial, tag, atau topik..."
                />
                <span className="kbd">Ctrl+K</span>
              </div>
              {hasFilters && (
                <button type="button" className="icon-btn" onClick={resetFilters}>
                  <RotateCcw size={14} />
                  <span>Reset</span>
                </button>
              )}
            </div>
          </motion.div>
        </section>

        <section id="docs">
          <div className="toolbar">
            <div className="pills">
              {categories.map((cat) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    className={`pill ${active ? "active" : ""}`}
                    onClick={() => setCategory(cat)}
                  >
                    {active && (
                      <motion.span
                        layoutId="activeCategory"
                        className="pill-bg"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="controls">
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

              <button
                type="button"
                className={`icon-btn ${viewMode === "grid" ? "active" : ""}`}
                onClick={() => setViewMode("grid")}
                aria-label="Tampilan grid"
              >
                <LayoutGrid size={15} />
              </button>
              <button
                type="button"
                className={`icon-btn ${viewMode === "list" ? "active" : ""}`}
                onClick={() => setViewMode("list")}
                aria-label="Tampilan daftar"
              >
                <List size={15} />
              </button>
            </div>
          </div>

          <div className="tags-bar">
            <Tag size={14} style={{ color: "var(--text-muted)", marginRight: 4 }} />
            {allTags.map((tag) => (
              <button
                key={tag}
                type="button"
                className={`tag-chip ${selectedTags.includes(tag) ? "active" : ""}`}
                onClick={() => toggleTag(tag)}
              >
                {tag}
              </button>
            ))}
          </div>

          {filteredPosts.length === 0 ? (
            <div className="empty">
              <p>Tidak ada materi yang cocok dengan filter saat ini.</p>
            </div>
          ) : (
            <motion.div
              layout
              className={viewMode === "grid" ? "posts-grid" : "posts-list"}
            >
              <AnimatePresence mode="popLayout">
                {filteredPosts.map((post) => {
                  const isSaved = savedIds.includes(post.id);
                  return (
                    <motion.article
                      layout
                      key={post.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.22 }}
                      className="card"
                      onClick={() => setActivePost(post)}
                    >
                      <div>
                        <div className="card-top">
                          <span className="cat-label">
                            <Folder size={13} />
                            {post.category}
                          </span>
                          <button
                            type="button"
                            className={`bookmark-btn ${isSaved ? "saved" : ""}`}
                            onClick={(e) => toggleSave(e, post.id)}
                            aria-label="Simpan materi"
                          >
                            {isSaved ? <BookmarkCheck size={16} /> : <Bookmark size={16} />}
                          </button>
                        </div>

                        <h2>{post.title}</h2>
                        <p>{post.excerpt}</p>

                        <div className="card-tags">
                          {post.tags.map((tag) => (
                            <span key={tag} className="mini-tag">{tag}</span>
                          ))}
                        </div>
                      </div>

                      <div className="card-meta">
                        <span>
                          <Calendar size={12} />
                          {formatDate(post.date)}
                        </span>
                        <span>
                          <Clock size={12} />
                          {post.readTime}
                        </span>
                      </div>
                    </motion.article>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          )}
        </section>
      </main>

      <AnimatePresence>
        {activePost && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActivePost(null)}
          >
            <motion.div
              className="modal"
              initial={{ opacity: 0, y: 16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="modal-header">
                <div>
                  <span className="cat-label">{activePost.category}</span>
                  <h2 style={{ marginTop: 6, fontSize: "1.2rem" }}>{activePost.title}</h2>
                </div>
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => setActivePost(null)}
                  aria-label="Tutup"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="card-meta">
                <span>
                  <Calendar size={12} />
                  {formatDate(activePost.date)}
                </span>
                <span>
                  <Clock size={12} />
                  {activePost.readTime}
                </span>
                <span>{activePost.author}</span>
              </div>

              <p className="modal-body">{activePost.content}</p>

              <div className="modal-footer">
                <button
                  type="button"
                  className="icon-btn"
                  onClick={(e) => toggleSave(e, activePost.id)}
                >
                  {savedIds.includes(activePost.id) ? (
                    <>
                      <BookmarkCheck size={14} />
                      <span>Tersimpan</span>
                    </>
                  ) : (
                    <>
                      <Bookmark size={14} />
                      <span>Simpan</span>
                    </>
                  )}
                </button>

                <a href={`#${activePost.slug}`} className="btn-primary">
                  <span>Buka Materi</span>
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
