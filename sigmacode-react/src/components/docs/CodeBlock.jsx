import { useMemo, useState } from "react";
import { Check, Copy } from "lucide-react";

function buildRules(lang) {
  const id = (lang || "").toLowerCase();
  const strDouble = { type: "string", re: /"(?:\\.|[^"\\])*"/y };
  const strSingle = { type: "string", re: /'(?:\\.|[^'\\])*'/y };
  const strTick = { type: "string", re: /`(?:\\.|[^`\\])*`/y };
  const blockComment = { type: "comment", re: /\/\*[\s\S]*?\*\//y };
  const lineComment = { type: "comment", re: new RegExp("\\/\\/[^\\n]*", "y") };
  const num = { type: "number", re: /\b\d+(?:\.\d+)?(?:px|rem|em|vh|vw|%|s|ms|fr|deg|i32|u32|f64|L)?\b/y };
  const punct = { type: "punct", re: /[{}()[\]:;,=<>]/y };

  if (id === "css") {
    return [
      blockComment,
      strDouble,
      strSingle,
      { type: "keyword", re: /@[a-z-]+/y },
      { type: "number", re: /#[0-9a-fA-F]{3,8}\b/y },
      { type: "attr", re: /[a-zA-Z-]+(?=\s*:)/y },
      { type: "fn", re: /\b[a-zA-Z-]+(?=\()/y },
      num,
      punct
    ];
  }

  if (id === "html" || id === "xml") {
    return [
      { type: "comment", re: /<!--[\s\S]*?-->/y },
      { type: "tag", re: /<\/?[a-zA-Z][a-zA-Z0-9-]*/y },
      strDouble,
      strSingle,
      { type: "attr", re: /\b[a-zA-Z-:]+(?=\s*=)/y },
      punct
    ];
  }

  if (id === "rust" || id === "rs") {
    return [
      blockComment,
      lineComment,
      strDouble,
      { type: "attr", re: /#\[[^\]]+\]/y },
      {
        type: "keyword",
        re: /\b(?:fn|let|mut|const|struct|enum|impl|trait|pub|mod|use|match|if|else|for|in|while|loop|return|async|await|move|where|type|Self|self|Some|None|Ok|Err|true|false)\b/y
      },
      { type: "fn", re: /\b[a-zA-Z_]\w*!?(?=\s*\()/y },
      num,
      punct
    ];
  }

  if (id === "kotlin" || id === "kt") {
    return [
      blockComment,
      lineComment,
      strDouble,
      strSingle,
      { type: "attr", re: /@[a-zA-Z_]\w*/y },
      {
        type: "keyword",
        re: /\b(?:fun|val|var|class|data|sealed|object|companion|interface|override|open|when|if|else|for|in|while|return|try|catch|finally|suspend|import|package|null|true|false|is|as)\b/y
      },
      { type: "fn", re: /\b[a-zA-Z_]\w*(?=\s*\()/y },
      num,
      punct
    ];
  }

  if (id === "bash" || id === "sh" || id === "shell") {
    return [
      { type: "comment", re: new RegExp("#[^\\n]*", "y") },
      strDouble,
      strSingle,
      { type: "attr", re: /--?[a-zA-Z][a-zA-Z0-9-]*/y },
      { type: "keyword", re: /\b(?:npm|node|git|cd|ls|mkdir|rm|cp|mv|cat|curl|sudo|cargo|rustc|kotlinc)\b/y },
      num
    ];
  }

  return [
    blockComment,
    lineComment,
    strTick,
    strDouble,
    strSingle,
    {
      type: "keyword",
      re: /\b(?:const|let|var|function|return|if|else|for|while|switch|case|break|continue|import|export|from|default|async|await|true|false|null|undefined|class|new|try|catch|typeof)\b/y
    },
    { type: "fn", re: /\b[a-zA-Z_$][\w$]*(?=\s*\()/y },
    num,
    punct
  ];
}

function tokenize(code, lang) {
  const rules = buildRules(lang);
  const tokens = [];
  let pos = 0;
  let plain = "";

  while (pos < code.length) {
    let matched = false;
    for (const rule of rules) {
      rule.re.lastIndex = pos;
      const m = rule.re.exec(code);
      if (m && m[0].length > 0) {
        if (plain) {
          tokens.push({ type: "plain", text: plain });
          plain = "";
        }
        tokens.push({ type: rule.type, text: m[0] });
        pos += m[0].length;
        matched = true;
        break;
      }
    }
    if (!matched) {
      plain += code[pos];
      pos += 1;
    }
  }

  if (plain) tokens.push({ type: "plain", text: plain });
  return tokens;
}

export function CodeBlock({ code, language }) {
  const [copied, setCopied] = useState(false);
  const tokens = useMemo(() => tokenize(code, language), [code, language]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      const area = document.createElement("textarea");
      area.value = code;
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      document.body.removeChild(area);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="code-block">
      <div className="code-header">
        <span className="code-lang">{language || "text"}</span>
        <button
          type="button"
          className="code-copy-btn"
          onClick={handleCopy}
          aria-label="Salin kode"
        >
          {copied ? (
            <>
              <Check size={13} strokeWidth={1.75} />
              <span>Tersalin</span>
            </>
          ) : (
            <>
              <Copy size={13} strokeWidth={1.75} />
              <span>Salin</span>
            </>
          )}
        </button>
      </div>
      <pre className="code-pre">
        <code>
          {tokens.map((tok, idx) =>
            tok.type === "plain" ? (
              <span key={idx}>{tok.text}</span>
            ) : (
              <span key={idx} className={`tok-${tok.type}`}>
                {tok.text}
              </span>
            )
          )}
        </code>
      </pre>
    </div>
  );
}
