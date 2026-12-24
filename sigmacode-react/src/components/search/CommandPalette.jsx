import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BookOpen,
  Bookmark,
  Clock,
  Folder,
  LayoutDashboard,
  Moon,
  Search,
  Sun
} from "lucide-react";
import { CategoryIcon } from "../ui/CategoryIcon";

function PaletteBody({
  onClose,
  items,
  onSelectItem,
  onNavigate,
  onTrackSearch,
  theme,
  onToggleTheme
}) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);

  useEffect(() => {
    const id = setTimeout(() => inputRef.current?.focus(), 20);
    return () => clearTimeout(id);
  }, []);

  const { actions, docCount } = useMemo(() => {
    const q = query.trim().toLowerCase();

    const pages = [
      { id: "nav:overview", group: "Navigasi", label: "Overview", meta: "Dashboard", icon: LayoutDashboard, run: () => onNavigate("/overview") },
      { id: "nav:projects", group: "Navigasi", label: "Projects", meta: "Dokumentasi", icon: Folder, run: () => onNavigate("/projects") },
      { id: "nav:docs", group: "Navigasi", label: "Knowledge Base", meta: "Artikel", icon: BookOpen, run: () => onNavigate("/docs") },
      { id: "nav:bookmarks", group: "Navigasi", label: "Bookmarks", meta: "Tersimpan", icon: Bookmark, run: () => onNavigate("/bookmarks") },
      { id: "nav:recent", group: "Navigasi", label: "Recently Viewed", meta: "Riwayat", icon: Clock, run: () => onNavigate("/recent") },
      {
        id: "act:theme",
        group: "Tindakan",
        label: theme === "dark" ? "Ganti ke Light Mode" : "Ganti ke Dark Mode",
        meta: "Tema",
        icon: theme === "dark" ? Sun : Moon,
        run: onToggleTheme
      }
    ].filter((entry) => !q || entry.label.toLowerCase().includes(q) || entry.meta.toLowerCase().includes(q));

    const docs = items
      .filter((item) => {
        if (!q) return true;
        return (
          item.title.toLowerCase().includes(q) ||
          item.excerpt.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          item.tags.some((t) => t.toLowerCase().includes(q))
        );
      })
      .map((item) => ({
        id: item.id,
        group: item.kind === "project" ? "Projects" : "Knowledge Base",
        label: item.title,
        meta: item.category,
        category: item.category,
        kind: item.kind,
        run: () => onSelectItem(item)
      }));

    return { actions: [...pages, ...docs], docCount: docs.length };
  }, [query, items, theme, onNavigate, onSelectItem, onToggleTheme]);

  const execute = (target) => {
    if (query.trim().length >= 2 && onTrackSearch) {
      onTrackSearch(query.trim(), docCount);
    }
    target.run();
    onClose();
  };

  const handleKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (actions.length ? (prev + 1) % actions.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => (actions.length ? (prev - 1 + actions.length) % actions.length : 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const target = actions[activeIndex] || actions[0];
      if (target) execute(target);
    }
  };

  const groups = useMemo(() => {
    const map = new Map();
    actions.forEach((entry, index) => {
      if (!map.has(entry.group)) map.set(entry.group, []);
      map.get(entry.group).push({ ...entry, index });
    });
    return Array.from(map.entries());
  }, [actions]);

  return (
    <motion.div
      className="palette-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.14 }}
      onClick={onClose}
    >
      <motion.div
        className="palette-box"
        initial={{ opacity: 0, y: -10, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -6, scale: 0.98 }}
        transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="palette-input-wrap">
          <Search size={15} strokeWidth={1.75} />
          <input
            ref={inputRef}
            className="palette-input"
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={handleKeyDown}
            placeholder="Cari dokumentasi, project, atau perintah..."
          />
          <span className="kbd">Esc</span>
        </div>

        <div className="palette-list">
          {actions.length === 0 ? (
            <div className="palette-empty">Tidak ada hasil untuk pencarian ini.</div>
          ) : (
            groups.map(([groupName, entries]) => (
              <div key={groupName}>
                <div className="palette-group-label">{groupName}</div>
                {entries.map((entry) => {
                  const Icon = entry.icon;
                  return (
                    <button
                      key={entry.id}
                      type="button"
                      className={`palette-item ${entry.index === activeIndex ? "active" : ""}`}
                      onMouseEnter={() => setActiveIndex(entry.index)}
                      onClick={() => execute(entry)}
                    >
                      <span className="palette-item-left">
                        {entry.category ? (
                          <CategoryIcon category={entry.category} kind={entry.kind} size={14} />
                        ) : (
                          Icon && <Icon size={14} strokeWidth={1.75} />
                        )}
                        <span className="palette-item-title">{entry.label}</span>
                      </span>
                      <span className="palette-item-meta">{entry.meta}</span>
                    </button>
                  );
                })}
              </div>
            ))
          )}
        </div>

        <div className="palette-footer">
          <span>Gunakan panah atas/bawah dan Enter</span>
          <span>{actions.length} hasil</span>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function CommandPalette(props) {
  return (
    <AnimatePresence>
      {props.open && <PaletteBody {...props} />}
    </AnimatePresence>
  );
}
