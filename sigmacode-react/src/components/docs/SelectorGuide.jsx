import { useRef, useState } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  ListOrdered
} from "lucide-react";
import { CodeBlock } from "./CodeBlock";
import { YouTubeCard } from "./YouTubeCard";

function SelectorCard({ id, title, badge, description, controls, preview, code, explanation }) {
  return (
    <article id={id} className="sel-card">
      <div className="sel-card-head">
        <h3 className="sel-card-title">{title}</h3>
        <span className="sel-card-badge">{badge}</span>
      </div>
      <p className="sel-card-desc">{description}</p>
      {controls && <div className="sel-controls">{controls}</div>}
      <div className="sel-preview">{preview}</div>
      <div className="sel-code-wrap">
        <CodeBlock code={code} language="css" />
      </div>
      <p className="sel-result-note">{explanation}</p>
    </article>
  );
}

const TOC_ITEMS = [
  { id: "konsep", label: "Konsep Dasar" },
  { id: "universal-selector", label: "Universal Selector" },
  { id: "element-selector", label: "Element Selector" },
  { id: "class-dan-id-selector", label: "Class dan ID Selector" },
  { id: "attribute-selector", label: "Attribute Selector" },
  { id: "multiple-selector", label: "Multiple Selector" },
  { id: "combinators", label: "Combinators (DOM)" },
  { id: "pseudo-classes", label: "Pseudo-classes" },
  { id: "pseudo-element-selectors", label: "Pseudo-element Selectors" },
  { id: "kesalahan-umum", label: "Kesalahan Umum" },
  { id: "best-practices", label: "Best Practices" },
  { id: "referensi-belajar", label: "Referensi Belajar" }
];

export function SelectorGuide({ item, relatedItems = [], onSelectItem }) {
  const [univOn, setUnivOn] = useState(true);
  const [elTarget, setElTarget] = useState("h4");
  const [classMode, setClassMode] = useState("class");
  const [attrMode, setAttrMode] = useState("email");
  const [multiOn, setMultiOn] = useState(true);
  const [comboMode, setComboMode] = useState("descendant");
  const [structMode, setStructMode] = useState("first");
  const [notOn, setNotOn] = useState(true);
  const [beforeOn, setBeforeOn] = useState(true);
  const [afterOn, setAfterOn] = useState(true);
  const [firstLetterOn, setFirstLetterOn] = useState(true);
  const [firstLineOn, setFirstLineOn] = useState(true);
  const [markerOn, setMarkerOn] = useState(true);
  const dialogRef = useRef(null);

  const comboInfo = {
    descendant: {
      syntax: ".box span",
      desc: "Memilih semua elemen span di dalam .box pada kedalaman berapa pun.",
      code: ".box span {\n  border-color: #1572B6;\n}",
      result: "Kedua span terpilih: baik anak langsung maupun span yang bersarang di dalam div."
    },
    child: {
      syntax: ".box > span",
      desc: "Hanya memilih elemen span yang merupakan anak langsung level pertama dari .box.",
      code: ".box > span {\n  border-color: #1572B6;\n}",
      result: "Hanya span langsung yang berubah; span di dalam .inner tidak ikut terkena."
    },
    adjacent: {
      syntax: "h4 + p",
      desc: "Hanya memilih satu elemen p tepat setelah elemen h4 dengan parent yang sama.",
      code: "h4 + p {\n  border-color: #1572B6;\n}",
      result: "Hanya paragraf pertama setelah h4 yang disorot."
    },
    general: {
      syntax: "h4 ~ p",
      desc: "Memilih semua elemen p saudara yang muncul setelah h4 pada parent yang sama.",
      code: "h4 ~ p {\n  border-color: #1572B6;\n}",
      result: "Semua paragraf setelah h4 ikut disorot sekaligus."
    }
  }[comboMode];

  const structCode = {
    first: "li:first-child {\n  border-color: #1572B6;\n}",
    last: "li:last-child {\n  border-color: #1572B6;\n}",
    even: "li:nth-child(even) {\n  border-color: #1572B6;\n}",
    third: "li:nth-child(3) {\n  border-color: #1572B6;\n}"
  }[structMode];

  return (
    <div className="sel-guide">
      <p className="sel-intro">
        CSS Selectors menentukan elemen HTML mana yang menerima aturan styling.
        Setiap bagian di bawah menampilkan hasil visual langsung terlebih dahulu
        sebelum contoh kode yang dapat disalin.
      </p>

      <YouTubeCard video={item.video} />

      <nav className="sel-toc" aria-label="Daftar isi artikel">
        <div className="sel-toc-head">
          <ListOrdered size={14} strokeWidth={1.75} />
          <span>Daftar Isi</span>
        </div>
        <ul className="sel-toc-list">
          {TOC_ITEMS.map((entry) => (
            <li key={entry.id}>
              <a href={`#${entry.id}`} className="sel-toc-link">
                {entry.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <section id="konsep" className="sel-section">
        <h2>Konsep Dasar</h2>
        <p className="sel-intro">
          Browser membaca selector dari kanan ke kiri untuk mencocokkan elemen pada
          DOM. Mulai dari selector sederhana seperti tag atau class, lalu gunakan
          combinators, pseudo-classes, dan pseudo-elements saat butuh penargetan
          spesifik tanpa menambah terlalu banyak class.
        </p>
      </section>

      <section className="sel-section">
        <h2>Basic dan Grouping Selectors</h2>

        <SelectorCard
          id="universal-selector"
          title="Universal Selector"
          badge="*"
          description="Memilih seluruh elemen HTML sekaligus, paling sering dipakai untuk reset spacing dan box-sizing."
          controls={
            <button
              type="button"
              className={`sel-btn ${univOn ? "active" : ""}`}
              onClick={() => setUnivOn((v) => !v)}
            >
              {univOn ? "Aturan * Aktif" : "Aturan * Nonaktif"}
            </button>
          }
          preview={
            <div className={univOn ? "sel-univ-on" : ""}>
              <span className="sel-preview-label">Preview DOM</span>
              <div className="sel-row">
                <span className="sel-box">Heading h4</span>
                <span className="sel-box">Paragraf p</span>
                <span className="sel-box">Span inline</span>
                <span className="sel-box">Button</span>
              </div>
            </div>
          }
          code={`* {\n  box-sizing: border-box;\n  outline: 1px dashed #1572B6;\n}`}
          explanation="Saat diaktifkan, seluruh elemen di dalam container langsung mendapat garis bantu outline biru yang sama."
        />

        <SelectorCard
          id="element-selector"
          title="Element Selector"
          badge={elTarget}
          description="Menargetkan seluruh elemen berdasarkan nama tag HTML seperti h4, p, atau div."
          controls={["h4", "p", "div"].map((tag) => (
            <button
              key={tag}
              type="button"
              className={`sel-btn ${elTarget === tag ? "active" : ""}`}
              onClick={() => setElTarget(tag)}
            >
              {tag}
            </button>
          ))}
          preview={
            <div>
              <span className="sel-preview-label">Preview elemen HTML</span>
              <div className="sel-row">
                <div className={`sel-box ${elTarget === "h4" ? "sel-hit" : ""}`}>h4 Judul</div>
                <div className={`sel-box ${elTarget === "p" ? "sel-hit" : ""}`}>p Paragraf</div>
                <div className={`sel-box ${elTarget === "div" ? "sel-hit" : ""}`}>div Container</div>
              </div>
            </div>
          }
          code={`${elTarget} {\n  border-color: #1572B6;\n}`}
          explanation={`Seluruh elemen <${elTarget}> di dalam area ini langsung disorot tanpa perlu atribut class.`}
        />

        <SelectorCard
          id="class-dan-id-selector"
          title="Class dan ID Selector"
          badge={classMode === "class" ? ".card" : "#utama"}
          description="Class dipakai ulang untuk banyak elemen, sedangkan ID merujuk ke satu elemen unik."
          controls={
            <>
              <button
                type="button"
                className={`sel-btn ${classMode === "class" ? "active" : ""}`}
                onClick={() => setClassMode("class")}
              >
                .card (reusable)
              </button>
              <button
                type="button"
                className={`sel-btn ${classMode === "id" ? "active" : ""}`}
                onClick={() => setClassMode("id")}
              >
                #utama (unik)
              </button>
            </>
          }
          preview={
            <div>
              <span className="sel-preview-label">Perbandingan cakupan</span>
              <div className="sel-row">
                <div className={`sel-box ${classMode === "class" || classMode === "id" ? "sel-hit" : ""}`}>
                  .card #utama
                </div>
                <div className={`sel-box ${classMode === "class" ? "sel-hit" : ""}`}>.card</div>
                <div className={`sel-box ${classMode === "class" ? "sel-hit" : ""}`}>.card</div>
              </div>
            </div>
          }
          code={
            classMode === "class"
              ? `.card {\n  border-color: #1572B6;\n}`
              : `#utama {\n  border-color: #1572B6;\n}`
          }
          explanation={
            classMode === "class"
              ? "Selector .card mengenai ketiga kartu sekaligus karena class dapat digunakan berulang kali."
              : "Selector #utama hanya mengenai satu elemen unik dan memiliki specificity lebih tinggi dari class."
          }
        />

        <SelectorCard
          id="attribute-selector"
          title="Attribute Selector"
          badge={
            attrMode === "email"
              ? 'input[type="email"]'
              : attrMode === "required"
                ? "input[required]"
                : 'a[target="_blank"]'
          }
          description="Memilih elemen berdasarkan keberadaan atau nilai atribut HTML seperti type, required, dan target."
          controls={
            <>
              <button
                type="button"
                className={`sel-btn ${attrMode === "email" ? "active" : ""}`}
                onClick={() => setAttrMode("email")}
              >
                type=email
              </button>
              <button
                type="button"
                className={`sel-btn ${attrMode === "required" ? "active" : ""}`}
                onClick={() => setAttrMode("required")}
              >
                required
              </button>
              <button
                type="button"
                className={`sel-btn ${attrMode === "blank" ? "active" : ""}`}
                onClick={() => setAttrMode("blank")}
              >
                target=_blank
              </button>
            </>
          }
          preview={
            <div className="sel-form-grid">
              <label className="sel-field">
                <span>Email (type="email", required)</span>
                <input
                  type="email"
                  required
                  readOnly
                  value="user@sigma.dev"
                  className={`sel-input ${attrMode === "email" || attrMode === "required" ? "sel-hit" : ""}`}
                />
              </label>
              <label className="sel-field">
                <span>Nama (type="text")</span>
                <input
                  type="text"
                  readOnly
                  value="Sabil"
                  className="sel-input"
                />
              </label>
              <div className="sel-field">
                <span>Tautan eksternal</span>
                <a
                  href="https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_selectors"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`sel-link ${attrMode === "blank" ? "sel-hit" : ""}`}
                >
                  <span>MDN Docs</span>
                  <ExternalLink size={12} strokeWidth={1.75} />
                </a>
              </div>
            </div>
          }
          code={
            attrMode === "email"
              ? `input[type="email"] {\n  border-color: #1572B6;\n}`
              : attrMode === "required"
                ? `input[required] {\n  border-color: #1572B6;\n}`
                : `a[target="_blank"] {\n  border-color: #1572B6;\n}`
          }
          explanation="Hanya elemen form atau tautan dengan atribut yang cocok yang diberi bingkai aktif biru."
        />

        <SelectorCard
          id="multiple-selector"
          title="Multiple Selector"
          badge="h4, .chip"
          description="Menggabungkan beberapa selector dengan koma agar berbagi aturan CSS tanpa duplikasi."
          controls={
            <button
              type="button"
              className={`sel-btn ${multiOn ? "active" : ""}`}
              onClick={() => setMultiOn((v) => !v)}
            >
              {multiOn ? "Grouping Aktif" : "Grouping Nonaktif"}
            </button>
          }
          preview={
            <div className="sel-row">
              <div className={`sel-box ${multiOn ? "sel-hit" : ""}`}>h4 Judul</div>
              <div className="sel-box">p Biasa</div>
              <div className={`sel-box ${multiOn ? "sel-hit" : ""}`}>.chip Label</div>
            </div>
          }
          code={`h4, .chip {\n  border-color: #1572B6;\n}`}
          explanation="Tag h4 dan elemen .chip mendapat gaya seragam sekaligus sementara paragraf biasa tetap netral."
        />
      </section>

      <section id="combinators" className="sel-section">
        <h2>Combinators</h2>

        <SelectorCard
          id="combinator-visualizer"
          title="Visualizer Hubungan DOM"
          badge={comboInfo.syntax}
          description={comboInfo.desc}
          controls={
            <>
              <button
                type="button"
                className={`sel-btn ${comboMode === "descendant" ? "active" : ""}`}
                onClick={() => setComboMode("descendant")}
              >
                Descendant ( )
              </button>
              <button
                type="button"
                className={`sel-btn ${comboMode === "child" ? "active" : ""}`}
                onClick={() => setComboMode("child")}
              >
                Child (&gt;)
              </button>
              <button
                type="button"
                className={`sel-btn ${comboMode === "adjacent" ? "active" : ""}`}
                onClick={() => setComboMode("adjacent")}
              >
                Adjacent (+)
              </button>
              <button
                type="button"
                className={`sel-btn ${comboMode === "general" ? "active" : ""}`}
                onClick={() => setComboMode("general")}
              >
                General (~)
              </button>
            </>
          }
          preview={
            <div className="sel-dom-box">
              <span className="sel-preview-label">Struktur &lt;div class="box"&gt;</span>
              <span
                className={`sel-dom-tag ${comboMode === "descendant" || comboMode === "child" ? "sel-hit" : ""}`}
              >
                &lt;span&gt; anak langsung
              </span>
              <div className="sel-dom-inner">
                <span className="sel-preview-label">&lt;div class="inner"&gt;</span>
                <span className={`sel-dom-tag ${comboMode === "descendant" ? "sel-hit" : ""}`}>
                  &lt;span&gt; cucu di dalam .inner
                </span>
              </div>
              <span className="sel-dom-tag">&lt;h4&gt; patokan sibling</span>
              <span
                className={`sel-dom-tag ${comboMode === "adjacent" || comboMode === "general" ? "sel-hit" : ""}`}
              >
                &lt;p&gt; saudara pertama setelah h4
              </span>
              <span className={`sel-dom-tag ${comboMode === "general" ? "sel-hit" : ""}`}>
                &lt;p&gt; saudara kedua setelah h4
              </span>
            </div>
          }
          code={comboInfo.code}
          explanation={comboInfo.result}
        />
      </section>

      <section id="pseudo-classes" className="sel-section">
        <h2>Pseudo-classes</h2>

        <SelectorCard
          id="interactive-pseudo-classes"
          title="Interactive Pseudo-classes"
          badge=":hover :focus :active"
          description="Menargetkan kondisi interaksi pengguna seperti kursor di atas tombol, fokus keyboard, atau saat tombol ditekan."
          preview={
            <div className="sel-row">
              <button type="button" className="sel-hover-btn">
                Arahkan / Klik Tahan Saya
              </button>
              <input
                type="text"
                className="sel-input"
                placeholder="Klik atau tekan Tab ke sini"
              />
            </div>
          }
          code={`.btn:hover {\n  background: #1572B6;\n  color: #ffffff;\n}\n.btn:active {\n  transform: scale(0.96);\n}\n.input:focus {\n  border-color: #1572B6;\n}`}
          explanation="Interaksi berjalan langsung dengan CSS native: arahkan kursor untuk :hover, klik tahan untuk :active, dan fokuskan input untuk :focus."
        />

        <SelectorCard
          id="structural-pseudo-classes"
          title="Structural Pseudo-classes"
          badge={`:${structMode === "even" ? "nth-child(even)" : structMode === "third" ? "nth-child(3)" : `${structMode}-child`}`}
          description="Memilih elemen berdasarkan posisinya di dalam parent tanpa menambah class khusus."
          controls={
            <>
              <button
                type="button"
                className={`sel-btn ${structMode === "first" ? "active" : ""}`}
                onClick={() => setStructMode("first")}
              >
                :first-child
              </button>
              <button
                type="button"
                className={`sel-btn ${structMode === "last" ? "active" : ""}`}
                onClick={() => setStructMode("last")}
              >
                :last-child
              </button>
              <button
                type="button"
                className={`sel-btn ${structMode === "even" ? "active" : ""}`}
                onClick={() => setStructMode("even")}
              >
                :nth-child(even)
              </button>
              <button
                type="button"
                className={`sel-btn ${structMode === "third" ? "active" : ""}`}
                onClick={() => setStructMode("third")}
              >
                :nth-child(3)
              </button>
            </>
          }
          preview={
            <ul className={`sel-struct-list sel-struct-${structMode}`}>
              <li>Item 1</li>
              <li>Item 2</li>
              <li>Item 3</li>
              <li>Item 4</li>
              <li>Item 5</li>
            </ul>
          }
          code={structCode}
          explanation="Item yang dipilih berubah otomatis mengikuti urutan posisinya di dalam elemen ul."
        />

        <SelectorCard
          id="form-pseudo-classes"
          title="Form Pseudo-classes"
          badge=":checked :disabled :valid"
          description="Memberikan umpan balik visual otomatis untuk status centang, kontrol nonaktif, dan validasi input."
          preview={
            <div className="sel-form-grid">
              <label className="sel-check-label">
                <input type="checkbox" className="sel-check-input" defaultChecked />
                <span className="sel-check-text">Centang untuk ubah gaya</span>
              </label>
              <input
                type="email"
                className="sel-input sel-input-validate"
                defaultValue="bukan-email"
                aria-label="Uji validasi email"
              />
              <button type="button" className="sel-hover-btn" disabled>
                Tombol Disabled
              </button>
            </div>
          }
          code={`input:checked + span {\n  color: #1572B6;\n}\ninput:invalid {\n  border-color: #dc2626;\n}\nbutton:disabled {\n  opacity: 0.5;\n}`}
          explanation="Coba hapus centang checkbox atau ubah teks menjadi format email valid untuk melihat perubahan status langsung."
        />

        <SelectorCard
          id="negation-pseudo-class"
          title="Negation Pseudo-class"
          badge=":not(.skip)"
          description="Memilih semua elemen yang tidak cocok dengan selector pengecualian di dalam tanda kurung."
          controls={
            <button
              type="button"
              className={`sel-btn ${notOn ? "active" : ""}`}
              onClick={() => setNotOn((v) => !v)}
            >
              {notOn ? ":not(.skip) Aktif" : ":not(.skip) Nonaktif"}
            </button>
          }
          preview={
            <div className="sel-row">
              <div className={`sel-box ${notOn ? "sel-hit" : ""}`}>.item</div>
              <div className="sel-box">.item.skip</div>
              <div className={`sel-box ${notOn ? "sel-hit" : ""}`}>.item</div>
            </div>
          }
          code={`.item:not(.skip) {\n  border-color: #1572B6;\n}`}
          explanation="Kedua kartu .item tersorot otomatis sementara kartu bertanda .skip sengaja dilewati."
        />
      </section>

      <section id="pseudo-element-selectors" className="sel-section">
        <h2>Pseudo-element Selectors</h2>

        <SelectorCard
          id="pe-before"
          title="::before"
          badge="::before"
          description="Menambahkan konten dekoratif atau label sebelum isi asli elemen tanpa mengubah HTML."
          controls={
            <button
              type="button"
              className={`sel-btn ${beforeOn ? "active" : ""}`}
              onClick={() => setBeforeOn((v) => !v)}
            >
              {beforeOn ? "Sembunyikan ::before" : "Aktifkan ::before"}
            </button>
          }
          preview={
            <div className={beforeOn ? "sel-pe-before-on" : ""}>
              Panduan Konfigurasi Nginx
            </div>
          }
          code={`.label::before {\n  content: "BARU";\n  background: #1572B6;\n  color: #ffffff;\n  padding: 2px 6px;\n}`}
          explanation="Badge BARU muncul tepat di depan teks judul meski tidak ditulis di markup HTML."
        />

        <SelectorCard
          id="pe-after"
          title="::after"
          badge="::after"
          description="Menambahkan konten setelah isi elemen, misalnya penanda tautan eksternal atau indikator status."
          controls={
            <button
              type="button"
              className={`sel-btn ${afterOn ? "active" : ""}`}
              onClick={() => setAfterOn((v) => !v)}
            >
              {afterOn ? "Sembunyikan ::after" : "Aktifkan ::after"}
            </button>
          }
          preview={
            <a
              href="https://developer.mozilla.org/en-US/docs/Web/CSS/Pseudo-elements"
              target="_blank"
              rel="noopener noreferrer"
              className={`sel-link ${afterOn ? "sel-pe-after-on" : ""}`}
            >
              Dokumentasi MDN
            </a>
          }
          code={`a[target="_blank"]::after {\n  content: " (eksternal)";\n  color: #1572B6;\n}`}
          explanation="Teks penanda eksternal ditambahkan otomatis sesudah label tautan tanpa menyentuh teks link."
        />

        <SelectorCard
          id="pe-first-letter"
          title="::first-letter"
          badge="::first-letter"
          description="Mengatur huruf pertama pada elemen blok seperti paragraf untuk gaya drop cap editorial."
          controls={
            <button
              type="button"
              className={`sel-btn ${firstLetterOn ? "active" : ""}`}
              onClick={() => setFirstLetterOn((v) => !v)}
            >
              {firstLetterOn ? "Nonaktifkan Drop Cap" : "Aktifkan Drop Cap"}
            </button>
          }
          preview={
            <p className={`sel-pe-text ${firstLetterOn ? "sel-pe-first-letter-on" : ""}`}>
              Pemahaman selector yang kuat membuat kode CSS lebih ringkas, mudah dibaca,
              dan tidak bergantung pada terlalu banyak class tambahan di HTML.
            </p>
          }
          code={`p::first-letter {\n  font-size: 2.3em;\n  font-weight: 700;\n  color: #1572B6;\n  float: left;\n}`}
          explanation="Huruf P diperbesar dan diberi warna aksen biru sementara sisa teks mengalir rapi di sebelahnya."
        />

        <SelectorCard
          id="pe-first-line"
          title="::first-line"
          badge="::first-line"
          description="Mengatur tampilan baris pertama teks secara dinamis mengikuti lebar layar container."
          controls={
            <button
              type="button"
              className={`sel-btn ${firstLineOn ? "active" : ""}`}
              onClick={() => setFirstLineOn((v) => !v)}
            >
              {firstLineOn ? "Nonaktifkan ::first-line" : "Aktifkan ::first-line"}
            </button>
          }
          preview={
            <p className={`sel-pe-text ${firstLineOn ? "sel-pe-first-line-on" : ""}`}>
              Baris pertama paragraf ini disorot otomatis oleh browser. Saat ukuran layar
              berubah, hanya kata yang berada di baris paling atas yang menerima gaya ini.
            </p>
          }
          code={`p::first-line {\n  color: #1572B6;\n  font-weight: 600;\n}`}
          explanation="Berbeda dengan elemen span statis, highlight otomatis menyesuaikan ulang saat viewport diperkecil."
        />

        <SelectorCard
          id="pe-selection"
          title="::selection"
          badge="::selection"
          description="Mengatur warna latar dan teks saat pengguna memblok atau menyorot kalimat."
          preview={
            <div>
              <span className="sel-preview-label">Blok teks ini dengan kursor</span>
              <p className="sel-pe-selection">
                Sorot sebagian kalimat ini untuk melihat warna seleksi biru khusus dari
                pseudo-element ::selection dengan kontras teks putih.
              </p>
            </div>
          }
          code={`p::selection {\n  background: #1572B6;\n  color: #ffffff;\n}`}
          explanation="Warna highlight bawaan browser diganti menjadi latar #1572B6 dan teks putih saat disorot."
        />

        <SelectorCard
          id="pe-marker"
          title="::marker"
          badge="::marker"
          description="Mengatur warna dan ketebalan bullet atau angka pada elemen daftar ul dan ol."
          controls={
            <button
              type="button"
              className={`sel-btn ${markerOn ? "active" : ""}`}
              onClick={() => setMarkerOn((v) => !v)}
            >
              {markerOn ? "Nonaktifkan ::marker" : "Aktifkan ::marker"}
            </button>
          }
          preview={
            <ul className={`sel-pe-list ${markerOn ? "sel-pe-marker-on" : ""}`}>
              <li>Universal dan Basic Selectors</li>
              <li>Combinators berbasis struktur DOM</li>
              <li>Pseudo-classes dan Pseudo-elements</li>
            </ul>
          }
          code={`li::marker {\n  color: #1572B6;\n  font-weight: 700;\n}`}
          explanation="Hanya simbol bullet daftar yang berubah warna menjadi biru sementara teks item tetap mengikuti tema."
        />

        <SelectorCard
          id="pe-placeholder"
          title="::placeholder"
          badge="::placeholder"
          description="Mengatur tampilan teks petunjuk di dalam kolom input atau textarea sebelum pengguna mengetik."
          preview={
            <input
              type="text"
              className="sel-input sel-pe-placeholder"
              placeholder="Contoh: masukkan alamat email aktif..."
              aria-label="Contoh placeholder"
              style={{ width: "100%", maxWidth: 340 }}
            />
          }
          code={`input::placeholder {\n  color: #1572B6;\n  font-style: italic;\n  opacity: 1;\n}`}
          explanation="Saat kolom kosong teks petunjuk tampil miring dan berwarna biru; begitu kamu mengetik, teks berubah ke warna teks normal."
        />

        <SelectorCard
          id="pe-backdrop"
          title="::backdrop"
          badge="::backdrop"
          description="Mengatur lapisan latar belakang penuh saat elemen native dialog dibuka dalam mode modal fullscreen."
          preview={
            <div>
              <button
                type="button"
                className="sel-btn active"
                onClick={() => dialogRef.current?.showModal()}
              >
                Buka Native Dialog
              </button>
              <dialog
                ref={dialogRef}
                className="sel-demo-dialog"
                onClick={(e) => {
                  if (e.target === dialogRef.current) dialogRef.current?.close();
                }}
              >
                <h4 className="sel-dialog-title">Demo ::backdrop Aktif</h4>
                <p className="sel-dialog-desc">
                  Lapisan gelap transparan dengan blur di belakang kotak ini dirender
                  langsung oleh pseudo-element dialog::backdrop bawaan browser.
                </p>
                <button
                  type="button"
                  className="sel-btn active"
                  onClick={() => dialogRef.current?.close()}
                >
                  Tutup Dialog
                </button>
              </dialog>
            </div>
          }
          code={`dialog::backdrop {\n  background: rgba(9, 9, 9, 0.72);\n  backdrop-filter: blur(3px);\n}`}
          explanation="Klik tombol Buka Native Dialog untuk melihat overlay layar penuh; tekan Esc atau klik area luar untuk menutup."
        />
      </section>

      <section id="kesalahan-umum" className="sel-section">
        <h2>Kesalahan Umum</h2>
        <ul className="sel-info-list">
          <li className="sel-info-item">
            <AlertCircle size={15} strokeWidth={1.75} style={{ flexShrink: 0, marginTop: 2 }} />
            <span>
              Menulis selector bersarang terlalu dalam seperti <code>header nav ul li a span</code> sehingga sulit di-override dan rapuh saat HTML berubah.
            </span>
          </li>
          <li className="sel-info-item">
            <AlertCircle size={15} strokeWidth={1.75} style={{ flexShrink: 0, marginTop: 2 }} />
            <span>
              Menyisipkan informasi penting lewat <code>::before</code> atau <code>::after</code> yang tidak selalu terbaca konsisten oleh pembaca layar.
            </span>
          </li>
          <li className="sel-info-item">
            <AlertCircle size={15} strokeWidth={1.75} style={{ flexShrink: 0, marginTop: 2 }} />
            <span>
              Lupa menuliskan properti <code>content: ""</code> pada <code>::before</code> / <code>::after</code> sehingga elemen tidak muncul sama sekali.
            </span>
          </li>
        </ul>
      </section>

      <section id="best-practices" className="sel-section">
        <h2>Best Practices</h2>
        <ul className="sel-info-list">
          <li className="sel-info-item">
            <CheckCircle2 size={15} strokeWidth={1.75} style={{ flexShrink: 0, marginTop: 2 }} />
            <span>Utamakan class selector yang jelas dan datar agar specificity tetap rendah dan mudah dirawat.</span>
          </li>
          <li className="sel-info-item">
            <CheckCircle2 size={15} strokeWidth={1.75} style={{ flexShrink: 0, marginTop: 2 }} />
            <span>Gunakan dua titik dua (<code>::</code>) untuk pseudo-elements agar jelas dibedakan dari pseudo-classes (<code>:</code>).</span>
          </li>
          <li className="sel-info-item">
            <CheckCircle2 size={15} strokeWidth={1.75} style={{ flexShrink: 0, marginTop: 2 }} />
            <span>Sertakan gaya <code>:focus-visible</code> pada tombol dan link demi aksesibilitas pengguna keyboard.</span>
          </li>
        </ul>
      </section>

      {relatedItems.length > 0 && (
        <section id="topik-terkait" className="sel-section">
          <h2>Topik Terkait</h2>
          <div className="sel-related-grid">
            {relatedItems.map((rel) => (
              <button
                key={rel.id}
                type="button"
                className="sel-related-btn"
                onClick={() => onSelectItem(rel)}
              >
                <span>{rel.title}</span>
                <ArrowUpRight size={14} strokeWidth={1.75} />
              </button>
            ))}
          </div>
        </section>
      )}

      <section id="referensi-belajar" className="sel-section">
        <h2>Referensi Belajar</h2>
        <ul className="sel-ref-list">
          <li>
            <a
              href="https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_selectors"
              target="_blank"
              rel="noopener noreferrer"
              className="sel-ref-link"
            >
              <span>
                <strong>MDN Web Docs: CSS Selectors</strong>
                <span className="sel-ref-sub">Dokumentasi resmi seluruh selector dan combinators CSS</span>
              </span>
              <BookOpen size={15} strokeWidth={1.75} />
            </a>
          </li>
          <li>
            <a
              href="https://www.youtube.com/watch?v=l1mER1bV0N0"
              target="_blank"
              rel="noopener noreferrer"
              className="sel-ref-link"
            >
              <span>
                <strong>Web Dev Simplified: Learn Every CSS Selector In 20 Minutes</strong>
                <span className="sel-ref-sub">YouTube Tutorial (English) · 19:38</span>
              </span>
              <ExternalLink size={15} strokeWidth={1.75} />
            </a>
          </li>
          <li>
            <a
              href="https://www.youtube.com/watch?v=OtBpgtqrjyo"
              target="_blank"
              rel="noopener noreferrer"
              className="sel-ref-link"
            >
              <span>
                <strong>Web Dev Simplified: Learn CSS Pseudo Elements In 8 Minutes</strong>
                <span className="sel-ref-sub">YouTube Tutorial (English) · 07:50</span>
              </span>
              <ExternalLink size={15} strokeWidth={1.75} />
            </a>
          </li>
          <li>
            <a
              href="https://www.youtube.com/watch?v=a69OMEJXaJo"
              target="_blank"
              rel="noopener noreferrer"
              className="sel-ref-link"
            >
              <span>
                <strong>Kevin Powell: CSS Selectors - beyond the very basics</strong>
                <span className="sel-ref-sub">YouTube Tutorial (English) · 18:47</span>
              </span>
              <ExternalLink size={15} strokeWidth={1.75} />
            </a>
          </li>
        </ul>
      </section>
    </div>
  );
}
