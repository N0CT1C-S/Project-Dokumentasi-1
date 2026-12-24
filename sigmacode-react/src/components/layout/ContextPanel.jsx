import { Bookmark, BookmarkCheck, X } from "lucide-react";
import { TableOfContents } from "../docs/TableOfContents";

function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString("id-ID", {
    year: "numeric",
    month: "short",
    day: "numeric"
  });
}

export function ContextPanel({
  open,
  onClose,
  activeItem,
  relatedItems,
  isSaved,
  onToggleSave,
  onSelectItem,
  stats,
  headings = [],
  activeHeadingId = "",
  onJumpHeading
}) {
  if (!open) return null;

  return (
    <aside className="context-panel">
      <div className="context-header">
        <span className="context-title">
          {activeItem ? "Properties" : "Workspace"}
        </span>
        <button
          type="button"
          className="icon-btn mobile-close context-close"
          onClick={onClose}
          aria-label="Tutup panel kanan"
        >
          <X size={14} strokeWidth={1.75} />
        </button>
      </div>

      {activeItem ? (
        <>
          <div className="prop-list">
            <div className="prop-row">
              <span className="prop-key">Tipe</span>
              <span className="prop-val">
                {activeItem.kind === "project" ? "Project" : "Knowledge Base"}
              </span>
            </div>
            <div className="prop-row">
              <span className="prop-key">Kategori</span>
              <span className="prop-val">{activeItem.category}</span>
            </div>
            <div className="prop-row">
              <span className="prop-key">Tanggal</span>
              <span className="prop-val">{formatDate(activeItem.date)}</span>
            </div>
            <div className="prop-row">
              <span className="prop-key">Estimasi</span>
              <span className="prop-val">{activeItem.readTime}</span>
            </div>
            <div className="prop-row">
              <span className="prop-key">Penulis</span>
              <span className="prop-val">{activeItem.author}</span>
            </div>
            <div className="prop-row">
              <span className="prop-key">Sumber</span>
              <span className="prop-val mono">{activeItem.legacyFile}</span>
            </div>
          </div>

          <div className="context-section">
            <button
              type="button"
              className={isSaved ? "btn-primary" : "btn-secondary"}
              onClick={() => onToggleSave(activeItem.id)}
              style={{ justifyContent: "center" }}
            >
              {isSaved ? (
                <>
                  <BookmarkCheck size={14} strokeWidth={1.75} />
                  <span>Tersimpan</span>
                </>
              ) : (
                <>
                  <Bookmark size={14} strokeWidth={1.75} />
                  <span>Simpan Bookmark</span>
                </>
              )}
            </button>
          </div>

          {headings.length > 0 && (
            <div className="context-section">
              <span className="context-title">Daftar Isi</span>
              <TableOfContents
                headings={headings}
                activeId={activeHeadingId}
                onJump={onJumpHeading}
              />
            </div>
          )}

          <div className="context-section">
            <span className="context-title">Tags</span>
            <div className="doc-tags">
              {activeItem.tags.map((tag) => (
                <span key={tag} className="mini-tag">{tag}</span>
              ))}
            </div>
          </div>

          {relatedItems.length > 0 && (
            <div className="context-section">
              <span className="context-title">Terkait</span>
              <div className="related-list">
                {relatedItems.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className="related-item"
                    onClick={() => onSelectItem(item)}
                  >
                    <span className="related-item-title">{item.title}</span>
                    <span className="related-item-meta">
                      {item.category} · {item.readTime}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </>
      ) : (
        <>
          <div className="prop-list">
            <div className="prop-row">
              <span className="prop-key">Total Project</span>
              <span className="prop-val">{stats.projects}</span>
            </div>
            <div className="prop-row">
              <span className="prop-key">Total Artikel</span>
              <span className="prop-val">{stats.articles}</span>
            </div>
            <div className="prop-row">
              <span className="prop-key">Bookmarks</span>
              <span className="prop-val">{stats.bookmarks}</span>
            </div>
            <div className="prop-row">
              <span className="prop-key">Baru Dilihat</span>
              <span className="prop-val">{stats.recent}</span>
            </div>
          </div>

          <div className="context-section">
            <span className="context-title">Shortcut</span>
            <div className="prop-list">
              <div className="prop-row">
                <span className="prop-key">Command Palette</span>
                <span className="kbd">Ctrl K</span>
              </div>
              <div className="prop-row">
                <span className="prop-key">Pencarian Cepat</span>
                <span className="kbd">/</span>
              </div>
              <div className="prop-row">
                <span className="prop-key">Tutup Overlay</span>
                <span className="kbd">Esc</span>
              </div>
            </div>
          </div>
        </>
      )}
    </aside>
  );
}
