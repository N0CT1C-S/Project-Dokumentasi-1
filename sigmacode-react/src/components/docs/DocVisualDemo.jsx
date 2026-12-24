import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { getLanguageColor } from "../../data/languageMeta";

function DemoShell({ title, category, controls, snippet, caption, children }) {
  const [copied, setCopied] = useState(false);
  const accent = getLanguageColor(category, "var(--text-primary)");

  const handleCopy = () => {
    if (!snippet) return;
    navigator.clipboard?.writeText(snippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  };

  return (
    <section className="demo-shell" style={{ "--demo-accent": accent }}>
      <div className="demo-topbar">
        <span className="demo-title-wrap">
          <span className="demo-dot" style={{ background: accent }} />
          <span>{title}</span>
        </span>
        {controls && <div className="demo-controls">{controls}</div>}
      </div>
      <div className="demo-stage">
        {children}
        {caption && <span className="demo-caption">{caption}</span>}
      </div>
      {snippet && (
        <div className="demo-snippet-bar">
          <pre className="demo-code-mini"><code>{snippet}</code></pre>
          <button type="button" className="demo-copy-btn" onClick={handleCopy}>
            {copied ? <Check size={12} strokeWidth={1.75} /> : <Copy size={12} strokeWidth={1.75} />}
            <span>{copied ? "Disalin" : "Salin"}</span>
          </button>
        </div>
      )}
    </section>
  );
}

function ResponsiveDemo() {
  const [device, setDevice] = useState("desktop");
  const config = {
    mobile: { width: "260px", cols: 1, label: "375px · 1 kolom (@media max-width: 640px)" },
    tablet: { width: "440px", cols: 2, label: "768px · 2 kolom (@media min-width: 641px)" },
    desktop: { width: "100%", cols: 4, label: "1200px · 4 kolom (default desktop)" }
  }[device];

  return (
    <DemoShell
      title="Preview Media Queries"
      category="CSS"
      controls={["mobile", "tablet", "desktop"].map((d) => (
        <button
          key={d}
          type="button"
          className={`demo-btn ${device === d ? "active" : ""}`}
          onClick={() => setDevice(d)}
        >
          {d}
        </button>
      ))}
      caption={config.label}
      snippet={`grid-template-columns: repeat(${config.cols}, 1fr);`}
    >
      <div className="demo-device-frame" style={{ width: config.width }}>
        <div
          className="demo-grid-preview"
          style={{ gridTemplateColumns: `repeat(${config.cols}, minmax(0, 1fr))` }}
        >
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="demo-box accent">Card {n}</div>
          ))}
        </div>
      </div>
    </DemoShell>
  );
}

function FlexboxDemo() {
  const [justify, setJustify] = useState("space-between");
  const [direction, setDirection] = useState("row");

  return (
    <DemoShell
      title="Preview Flexbox Container"
      category="CSS"
      controls={
        <>
          {["flex-start", "center", "space-between"].map((j) => (
            <button
              key={j}
              type="button"
              className={`demo-btn ${justify === j ? "active" : ""}`}
              onClick={() => setJustify(j)}
            >
              {j}
            </button>
          ))}
          <button
            type="button"
            className={`demo-btn ${direction === "column" ? "active" : ""}`}
            onClick={() => setDirection((v) => (v === "row" ? "column" : "row"))}
          >
            {direction}
          </button>
        </>
      }
      snippet={`display: flex; flex-direction: ${direction}; justify-content: ${justify}; align-items: center;`}
    >
      <div
        className="demo-flex-stage"
        style={{ flexDirection: direction, justifyContent: justify, alignItems: "center" }}
      >
        {["Item A", "Item B", "Item C"].map((label) => (
          <div key={label} className="demo-box accent">{label}</div>
        ))}
      </div>
    </DemoShell>
  );
}

function GridDemo() {
  const [cols, setCols] = useState(3);
  return (
    <DemoShell
      title="Preview CSS Grid"
      category="CSS"
      controls={[2, 3, 4].map((n) => (
        <button
          key={n}
          type="button"
          className={`demo-btn ${cols === n ? "active" : ""}`}
          onClick={() => setCols(n)}
        >
          {n} kolom
        </button>
      ))}
      snippet={`display: grid; grid-template-columns: repeat(${cols}, minmax(0, 1fr)); gap: 8px;`}
    >
      <div
        className="demo-grid-preview"
        style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
      >
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <div key={n} className="demo-box accent">Cell {n}</div>
        ))}
      </div>
    </DemoShell>
  );
}

function AnimationDemo() {
  const [mode, setMode] = useState("idle");
  return (
    <DemoShell
      title="Preview Transition & Keyframes"
      category="CSS"
      controls={
        <>
          <button
            type="button"
            className={`demo-btn ${mode === "moved" ? "active" : ""}`}
            onClick={() => setMode((v) => (v === "moved" ? "idle" : "moved"))}
          >
            Transition
          </button>
          <button
            type="button"
            className={`demo-btn ${mode === "loop" ? "active" : ""}`}
            onClick={() => setMode((v) => (v === "loop" ? "idle" : "loop"))}
          >
            Keyframes Loop
          </button>
        </>
      }
      snippet={
        mode === "loop"
          ? "animation: slideLoop 1.8s ease-in-out infinite;"
          : "transition: transform 0.5s ease, border-radius 0.5s ease;"
      }
    >
      <div className="demo-anim-track">
        <div
          className={`demo-anim-puck ${mode === "moved" ? "moved" : ""} ${mode === "loop" ? "looping" : ""}`}
        />
      </div>
    </DemoShell>
  );
}

function MarginDemo() {
  const [space, setSpace] = useState(16);
  return (
    <DemoShell
      title="Preview Ruang Margin"
      category="CSS"
      controls={[8, 16, 32].map((px) => (
        <button
          key={px}
          type="button"
          className={`demo-btn ${space === px ? "active" : ""}`}
          onClick={() => setSpace(px)}
        >
          {px}px
        </button>
      ))}
      snippet={`margin: ${space}px;`}
    >
      <div className="demo-margin-outer" style={{ padding: space }}>
        <div className="demo-margin-inner">Konten dengan margin luar {space}px</div>
      </div>
    </DemoShell>
  );
}

function VariablesDemo() {
  const [accent, setAccent] = useState("#1572B6");
  return (
    <DemoShell
      title="Preview CSS Custom Properties"
      category="CSS"
      controls={[
        { label: "CSS Blue", val: "#1572B6" },
        { label: "HTML Orange", val: "#E34F26" },
        { label: "Kotlin Purple", val: "#7F52FF" }
      ].map((c) => (
        <button
          key={c.val}
          type="button"
          className={`demo-btn ${accent === c.val ? "active" : ""}`}
          onClick={() => setAccent(c.val)}
        >
          {c.label}
        </button>
      ))}
      snippet={`:root { --accent: ${accent}; } .box { border-color: var(--accent); }`}
    >
      <div className="demo-box" style={{ borderColor: accent, borderWidth: 2 }}>
        Elemen membaca var(--accent) = {accent}
      </div>
    </DemoShell>
  );
}

function SelectorDemo() {
  const [target, setTarget] = useState(".card");
  return (
    <DemoShell
      title="Preview CSS Selectors"
      category="CSS"
      controls={[".card", ".featured", "div"].map((sel) => (
        <button
          key={sel}
          type="button"
          className={`demo-btn ${target === sel ? "active" : ""}`}
          onClick={() => setTarget(sel)}
        >
          {sel}
        </button>
      ))}
      snippet={`${target} { border-color: #1572B6; }`}
    >
      <div className="demo-grid-preview" style={{ gridTemplateColumns: "repeat(3, minmax(0, 1fr))" }}>
        <div className={`demo-box ${target === ".card" || target === "div" ? "accent" : ""}`}>.card</div>
        <div className={`demo-box ${target === ".card" || target === ".featured" || target === "div" ? "accent" : ""}`}>.card.featured</div>
        <div className={`demo-box ${target === "div" ? "accent" : ""}`}>div biasa</div>
      </div>
    </DemoShell>
  );
}

function HtmlTablesDemo() {
  return (
    <DemoShell title="Hasil Render Tabel HTML" category="HTML">
      <div className="demo-html-preview">
        <table>
          <thead>
            <tr>
              <th>Layanan</th>
              <th>Port</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>SSH</td><td>22</td></tr>
            <tr><td>HTTPS</td><td>443</td></tr>
          </tbody>
        </table>
      </div>
    </DemoShell>
  );
}

function HtmlFormsDemo() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <DemoShell title="Hasil Render Form HTML Interaktif" category="HTML">
      <div className="demo-html-preview">
        <form
          className="demo-html-form"
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
        >
          <label htmlFor="demo-email">Email</label>
          <input
            id="demo-email"
            type="email"
            required
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setSent(false);
            }}
            placeholder="nama@domain.com"
          />
          <button type="submit" className="demo-btn active" style={{ width: "fit-content" }}>
            Kirim
          </button>
          {sent && <span className="demo-caption">Form valid untuk: {email}</span>}
        </form>
      </div>
    </DemoShell>
  );
}

function HtmlSemanticDemo() {
  return (
    <DemoShell title="Struktur Visual Semantic HTML" category="HTML">
      <div className="demo-semantic-grid">
        <div className="demo-semantic-block demo-semantic-full">&lt;header&gt; + &lt;nav&gt;</div>
        <div className="demo-semantic-block">&lt;main&gt; &rarr; &lt;article&gt;</div>
        <div className="demo-semantic-block">&lt;aside&gt;</div>
        <div className="demo-semantic-block demo-semantic-full">&lt;footer&gt;</div>
      </div>
    </DemoShell>
  );
}


function HtmlEntitiesDemo() {
  const presets = [
    {
      key: "tag",
      label: "Tag HTML",
      raw: '<div class="box">A & B</div>',
      code: "&lt;div class=&quot;box&quot;&gt;A &amp; B&lt;/div&gt;",
      note: "Menampilkan tag HTML sebagai teks agar tidak dieksekusi browser."
    },
    {
      key: "symbol",
      label: "Simbol &copy;",
      raw: "© 2026 SigmaCode — Dokumentasi Teknis",
      code: "&copy; 2026 SigmaCode &mdash; Dokumentasi Teknis",
      note: "Simbol hak cipta dan tanda pisah panjang (em dash)."
    },
    {
      key: "amp",
      label: "Dan &amp;",
      raw: "HTML & CSS",
      code: "HTML &amp; CSS",
      note: "Gunakan &amp; agar tidak bentrok dengan penulisan entity lain."
    },
    {
      key: "numeric",
      label: "Kode Numerik",
      raw: "★ ♥ →",
      code: "&#9733; &#9829; &#8594;",
      note: "Entity juga bisa ditulis memakai nomor desimal Unicode."
    }
  ];
  const [active, setActive] = useState("tag");
  const current = presets.find((p) => p.key === active) || presets[0];

  return (
    <DemoShell
      title="Preview HTML Entities"
      category="HTML"
      controls={presets.map((p) => (
        <button
          key={p.key}
          type="button"
          className={`demo-btn ${active === p.key ? "active" : ""}`}
          onClick={() => setActive(p.key)}
        >
          {p.label}
        </button>
      ))}
      caption={current.note}
      snippet={current.code}
    >
      <div className="demo-entity-grid">
        <div className="demo-entity-box">
          <span className="demo-entity-label">Kode Entity</span>
          <div className="demo-entity-val">{current.code}</div>
        </div>
        <div className="demo-entity-box" style={{ borderColor: "var(--demo-accent)" }}>
          <span className="demo-entity-label">Hasil Render</span>
          <div className="demo-entity-render">{current.raw}</div>
        </div>
      </div>
    </DemoShell>
  );
}

const DEMO_MAP = {
  responsive: ResponsiveDemo,
  flexbox: FlexboxDemo,
  grid: GridDemo,
  animation: AnimationDemo,
  margin: MarginDemo,
  variables: VariablesDemo,
  selector: SelectorDemo,
  "html-tables": HtmlTablesDemo,
  "html-forms-input": HtmlFormsDemo,
  "html-semantic": HtmlSemanticDemo,
  "html-entities": HtmlEntitiesDemo,
  "entities": HtmlEntitiesDemo,
  "html-entity": HtmlEntitiesDemo
};

export function DocVisualDemo({ slug }) {
  const Component = DEMO_MAP[slug];
  if (!Component) return null;
  return <Component />;
}
