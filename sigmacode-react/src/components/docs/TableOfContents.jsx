export function TableOfContents({ headings, activeId, onJump }) {
  if (!headings || headings.length === 0) return null;

  return (
    <nav className="toc-list" aria-label="Table of Contents">
      {headings.map((h) => (
        <button
          key={h.id}
          type="button"
          className={`toc-item level-${h.level} ${activeId === h.id ? "active" : ""}`}
          onClick={() => onJump(h.id)}
        >
          {h.text}
        </button>
      ))}
    </nav>
  );
}
