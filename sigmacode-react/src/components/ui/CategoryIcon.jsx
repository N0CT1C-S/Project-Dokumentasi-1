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

export function CategoryIcon({ category, kind = "article", size = 15 }) {
  if (category === "NoctFlow") {
    return (
      <span
        style={{
          fontWeight: 800,
          fontSize: 13,
          letterSpacing: "-0.03em",
          lineHeight: 1,
          flexShrink: 0
        }}
      >
        Noc<span style={{ color: "#f97316" }}>t</span>Flow
      </span>
    );
  }
  if (isLanguageCategory(category)) {
    return <LanguageIcon name={category} size={size} />;
  }
  const Icon = CATEGORY_ICONS[category] || (kind === "project" ? Folder : FileText);
  return <Icon size={size} strokeWidth={1.75} aria-hidden="true" />;
}
