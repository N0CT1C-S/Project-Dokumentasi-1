import { useState } from "react";
import { motion } from "framer-motion";
import {
  BookOpen,
  Bookmark,
  ChevronDown,
  ChevronRight,
  Clock,
  Folder,
  LayoutDashboard,
  Search,
  X
} from "lucide-react";
import { docCategories, projectCategories, slugifyCategory } from "../../data/categories";
import { CategoryIcon } from "../ui/CategoryIcon";
import { ThemeSwitch } from "../ui/ThemeSwitch";

export function Sidebar({
  open,
  path,
  onNavigate,
  onOpenPalette,
  onCloseMobile,
  theme,
  onToggleTheme,
  bookmarkCount,
  recentCount,
  projects,
  articles
}) {
  const [projectsExpanded, setProjectsExpanded] = useState(false);
  const [docsExpanded, setDocsExpanded] = useState(true);

  const mainNav = [
    { label: "Overview", target: "/overview", icon: LayoutDashboard },
    { label: "Projects", target: "/projects", icon: Folder, count: projects.length },
    { label: "Knowledge Base", target: "/docs", icon: BookOpen, count: articles.length },
    { label: "Bookmarks", target: "/bookmarks", icon: Bookmark, count: bookmarkCount },
    { label: "Recently Viewed", target: "/recent", icon: Clock, count: recentCount }
  ];

  const countByCategory = (list, cat) =>
    list.filter((item) => item.category.toLowerCase() === cat.toLowerCase()).length;

  const visibleProjectCategories = projectCategories.filter(
    (cat) => countByCategory(projects, cat) > 0
  );
  const visibleDocCategories = docCategories.filter(
    (cat) => countByCategory(articles, cat) > 0
  );

  return (
    <aside className={`sidebar ${open ? "" : "collapsed"}`}>
      <div className="sidebar-inner">
        <div className="sidebar-brand">
          <button
            type="button"
            className="brand-link"
            onClick={() => onNavigate("/overview")}
            
          >
            <span className="brand-mark">Σ</span>
            <span className="brand-name">SigmaCode</span>
          </button>
          <button
            type="button"
            className="icon-btn mobile-close sidebar-close"
            onClick={onCloseMobile}
            aria-label="Tutup sidebar"
          >
            <X size={15} strokeWidth={1.75} />
          </button>
        </div>

        <button
          type="button"
          className="sidebar-search-btn"
          onClick={onOpenPalette}
        >
          <span className="sidebar-search-left">
            <Search size={14} strokeWidth={1.75} />
            <span>Cari...</span>
          </span>
          <span className="kbd">Ctrl K</span>
        </button>

        <div className="sidebar-scroll">
          <div className="nav-list">
            {mainNav.map((item) => {
              const Icon = item.icon;
              const active =
                path === item.target ||
                (item.target === "/projects" && path.startsWith("/projects/")) ||
                (item.target === "/docs" && path.startsWith("/docs/"));
              return (
                <button
                  key={item.target}
                  type="button"
                  className={`nav-item ${active ? "active" : ""}`}
                  onClick={() => onNavigate(item.target)}
                >
                  {active && (
                    <motion.span
                      layoutId="sidebarActive"
                      className="nav-item-bg"
                      transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                    />
                  )}
                  <span className="nav-item-fg">
                    <span className="nav-item-left">
                      <Icon size={14} strokeWidth={1.75} />
                      <span className="nav-item-text">{item.label}</span>
                    </span>
                    {typeof item.count === "number" && (
                      <span className="nav-badge">{item.count}</span>
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          {visibleProjectCategories.length > 0 && (
            <div className="nav-group">
              <button
                type="button"
                className="nav-group-toggle"
                onClick={() => setProjectsExpanded((v) => !v)}
              >
                {projectsExpanded ? (
                  <ChevronDown size={13} strokeWidth={1.75} />
                ) : (
                  <ChevronRight size={13} strokeWidth={1.75} />
                )}
                <span>Kategori Project</span>
              </button>
              {projectsExpanded && (
                <div className="nav-list">
                  {visibleProjectCategories.map((cat) => {
                    const target = `/category/projects/${slugifyCategory(cat)}`;
                    const count = countByCategory(projects, cat);
                    const active = path === target;
                    return (
                      <button
                        key={cat}
                        type="button"
                        className={`nav-item ${active ? "active" : ""}`}
                        onClick={() => onNavigate(target)}
                      >
                        {active && <span className="nav-item-bg" />}
                        <span className="nav-item-fg">
                          <span className="nav-item-left" style={{ gap: 7 }}>
                            <CategoryIcon category={cat} kind="project" size={13} />
                            {cat !== "NoctFlow" && <span className="nav-item-text">{cat}</span>}
                          </span>
                          {count > 0 && <span className="nav-badge">{count}</span>}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {visibleDocCategories.length > 0 && (
            <div className="nav-group">
              <button
                type="button"
                className="nav-group-toggle"
                onClick={() => setDocsExpanded((v) => !v)}
              >
                {docsExpanded ? (
                  <ChevronDown size={13} strokeWidth={1.75} />
                ) : (
                  <ChevronRight size={13} strokeWidth={1.75} />
                )}
                <span>Knowledge Base</span>
              </button>
              {docsExpanded && (
                <div className="nav-list">
                  {visibleDocCategories.map((cat) => {
                    const target = `/category/docs/${slugifyCategory(cat)}`;
                    const count = countByCategory(articles, cat);
                    const active = path === target;
                    return (
                      <button
                        key={cat}
                        type="button"
                        className={`nav-item ${active ? "active" : ""}`}
                        onClick={() => onNavigate(target)}
                      >
                        {active && <span className="nav-item-bg" />}
                        <span className="nav-item-fg">
                          <span className="nav-item-left" style={{ gap: 7 }}>
                            <CategoryIcon category={cat} size={13} mode="wordmark" />
                            {cat !== "NoctFlow" && <span className="nav-item-text">{cat}</span>}
                          </span>
                          {count > 0 && <span className="nav-badge">{count}</span>}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>

        <div className="sidebar-footer">
          <span className="footer-label">Tema</span>
          <ThemeSwitch theme={theme} onToggle={onToggleTheme} />
        </div>
      </div>
    </aside>
  );
}
