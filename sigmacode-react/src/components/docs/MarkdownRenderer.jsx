import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { parseBlocks } from "../../utils/markdown";
import { CodeBlock } from "./CodeBlock";

function renderInline(text, onOpenImage, keyPrefix) {
  const nodes = [];
  const pattern = /(`[^`]+`)|(!\[[^\]]*\]\([^)]+\))|(\[[^\]]+\]\([^)]+\))|(\*\*[^*]+\*\*)|(\*[^*]+\*)/g;
  let lastIndex = 0;
  let match;
  let part = 0;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }
    const token = match[0];
    const key = `${keyPrefix}-${part++}`;

    if (match[1]) {
      nodes.push(<code key={key}>{token.slice(1, -1)}</code>);
    } else if (match[2]) {
      const m = token.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
      if (m) {
        nodes.push(
          <button
            key={key}
            type="button"
            className="inline-img-btn"
            onClick={() => onOpenImage({ alt: m[1], src: m[2] })}
          >
            <img src={m[2]} alt={m[1]} loading="lazy" />
          </button>
        );
      }
    } else if (match[3]) {
      const m = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (m && /^(?:https?:|\/|#)/.test(m[2])) {
        const external = m[2].startsWith("http");
        nodes.push(
          <a
            key={key}
            href={m[2]}
            target={external ? "_blank" : undefined}
            rel={external ? "noreferrer noopener" : undefined}
          >
            {m[1]}
          </a>
        );
      } else {
        nodes.push(token);
      }
    } else if (match[4]) {
      nodes.push(<strong key={key}>{token.slice(2, -2)}</strong>);
    } else if (match[5]) {
      nodes.push(<em key={key}>{token.slice(1, -1)}</em>);
    }

    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return nodes;
}

export function MarkdownRenderer({ content }) {
  const blocks = useMemo(() => parseBlocks(content), [content]);
  const [lightboxImage, setLightboxImage] = useState(null);

  useEffect(() => {
    if (!lightboxImage) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setLightboxImage(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxImage]);

  return (
    <>
      <div className="md-body">
        {blocks.map((block, idx) => {
          if (block.type === "code") {
            return (
              <CodeBlock
                key={`code-${idx}`}
                code={block.content}
                language={block.language}
              />
            );
          }

          if (block.type === "heading") {
            const Tag = `h${block.level}`;
            return (
              <Tag key={block.id} id={block.id} className="md-heading">
                {block.text}
              </Tag>
            );
          }

          if (block.type === "p") {
            return (
              <p key={`p-${idx}`}>
                {renderInline(block.text, setLightboxImage, `p-${idx}`)}
              </p>
            );
          }

          if (block.type === "blockquote") {
            return (
              <blockquote key={`q-${idx}`}>
                {renderInline(block.text, setLightboxImage, `q-${idx}`)}
              </blockquote>
            );
          }

          if (block.type === "ul") {
            return (
              <ul key={`ul-${idx}`}>
                {block.items.map((item, itemIdx) => (
                  <li key={itemIdx}>
                    {renderInline(item, setLightboxImage, `ul-${idx}-${itemIdx}`)}
                  </li>
                ))}
              </ul>
            );
          }

          if (block.type === "ol") {
            return (
              <ol key={`ol-${idx}`}>
                {block.items.map((item, itemIdx) => (
                  <li key={itemIdx}>
                    {renderInline(item, setLightboxImage, `ol-${idx}-${itemIdx}`)}
                  </li>
                ))}
              </ol>
            );
          }

          if (block.type === "table") {
            return (
              <div key={`t-${idx}`} className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      {block.headers.map((h, hIdx) => (
                        <th key={hIdx}>
                          {renderInline(h, setLightboxImage, `th-${idx}-${hIdx}`)}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row, rIdx) => (
                      <tr key={rIdx}>
                        {row.map((cell, cIdx) => (
                          <td key={cIdx}>
                            {renderInline(cell, setLightboxImage, `td-${idx}-${rIdx}-${cIdx}`)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          }

          if (block.type === "image") {
            return (
              <figure key={`img-${idx}`} className="md-figure">
                <button
                  type="button"
                  className="md-img-trigger"
                  onClick={() => setLightboxImage({ alt: block.alt, src: block.src })}
                >
                  <img src={block.src} alt={block.alt} loading="lazy" />
                </button>
                {block.alt && <figcaption>{block.alt}</figcaption>}
              </figure>
            );
          }

          if (block.type === "hr") {
            return <hr key={`hr-${idx}`} />;
          }

          return null;
        })}
      </div>

      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            className="lightbox-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.14 }}
            onClick={() => setLightboxImage(null)}
          >
            <motion.div
              className="lightbox-box"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.16 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="icon-btn lightbox-close"
                onClick={() => setLightboxImage(null)}
                aria-label="Tutup gambar"
              >
                <X size={16} strokeWidth={1.75} />
              </button>
              <img src={lightboxImage.src} alt={lightboxImage.alt} />
              {lightboxImage.alt && (
                <span className="lightbox-caption">{lightboxImage.alt}</span>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
