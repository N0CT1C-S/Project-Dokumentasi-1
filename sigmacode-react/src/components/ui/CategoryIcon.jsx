import {
  Code2,
  Download,
  FileText,
  FlaskConical,
  Folder,
  ListChecks,
  Network,
  PanelsTopLeft,
  Server,
  Settings2,
  ShieldCheck,
  Terminal,
  Workflow,
  Wrench
} from "lucide-react";
import { isLanguageCategory } from "../../data/languageMeta";
import { LanguageIcon } from "./LanguageIcon";

const CATEGORY_ICONS = {
  "Web Development": PanelsTopLeft,
  "Backend Development": Server,
  "Linux Administration": Terminal,
  "Linux Commands": Terminal,
  Networking: Network,
  "Networking Notes": Network,
  Cybersecurity: ShieldCheck,
  "Cybersecurity Notes": ShieldCheck,
  "Hardware & Troubleshooting": Wrench,
  Troubleshooting: Wrench,
  Automation: Workflow,
  "Programming Experiments": FlaskConical,
  "Programming Tutorials": Code2,
  "Installation Guides": Download,
  "Configuration Guides": Settings2,
  "Technical References": FileText,
  "Cheat Sheets": ListChecks,
  NoctFlow: Workflow
};

export function CategoryIcon({ category, kind = "article", size = 15, mode = "icon" }) {
  if (category === "NoctFlow") {
    if (mode === "wordmark") {
      return (
        <span
          style={{
            fontWeight: 800,
            fontSize: 13,
            letterSpacing: "-0.03em",
            lineHeight: 1,
            paddingLeft: 20,
            flexShrink: 0
          }}
        >
          Noc<span style={{ color: "#f97316" }}>t</span>Flow
        </span>
      );
    }
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        style={{ flexShrink: 0 }}
      >
        <path
          d="M5 19V5L19 19V5"
          stroke="currentColor"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M15 5H19V9"
          stroke="#f97316"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (isLanguageCategory(category)) {
    return <LanguageIcon name={category} size={size} />;
  }
  const Icon = CATEGORY_ICONS[category] || (kind === "project" ? Folder : FileText);
  return <Icon size={size} strokeWidth={1.75} aria-hidden="true" />;
}
