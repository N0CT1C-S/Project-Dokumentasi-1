import { ChevronRight, PanelLeft, PanelRight, Search } from "lucide-react";

export function TopBar({
  breadcrumbs,
  sidebarOpen,
  contextOpen,
  hasContext,
  onToggleSidebar,
  onToggleContext,
  onOpenPalette,
  onNavigate
}) {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <button
          type="button"
          className={`icon-btn ${sidebarOpen ? "active" : ""}`}
          onClick={onToggleSidebar}
          aria-label="Toggle sidebar"
        >
          <PanelLeft size={15} strokeWidth={1.75} />
        </button>

        <nav className="breadcrumbs" aria-label="Breadcrumb">
          {breadcrumbs.map((crumb, idx) => {
            const isLast = idx === breadcrumbs.length - 1;
            return (
              <span
                key={crumb.label}
                style={{ display: "inline-flex", alignItems: "center", gap: 6, minWidth: 0 }}
              >
                {idx > 0 && <ChevronRight size={13} strokeWidth={1.75} />}
                {isLast ? (
                  <span className="crumb-current">{crumb.label}</span>
                ) : (
                  <button
                    type="button"
                    className="crumb"
                    onClick={() => onNavigate(crumb.to)}
                  >
                    {crumb.label}
                  </button>
                )}
              </span>
            );
          })}
        </nav>
      </div>

      <div className="topbar-right">
        <button
          type="button"
          className="icon-btn"
          onClick={onOpenPalette}
          aria-label="Command Palette"
        >
          <Search size={15} strokeWidth={1.75} />
        </button>
        {hasContext && (
          <button
            type="button"
            className={`icon-btn ${contextOpen ? "active" : ""}`}
            onClick={onToggleContext}
            aria-label="Toggle context panel"
          >
            <PanelRight size={15} strokeWidth={1.75} />
          </button>
        )}
      </div>
    </header>
  );
}
