export const projectCategories = [
  "Web Development",
  "Backend Development",
  "Linux Administration",
  "Networking",
  "Cybersecurity",
  "Hardware & Troubleshooting",
  "Automation",
  "Programming Experiments"
];

export const docCategories = [
  "HTML",
  "CSS",
  "JavaScript",
  "Rust",
  "Kotlin",
  "C++",
  "C#",
  "Python",
  "Golang",
  "Flutter",
  "Linux Commands",
  "Networking Notes",
  "Cybersecurity Notes",
  "Programming Tutorials",
  "Installation Guides",
  "Configuration Guides",
  "Troubleshooting",
  "Technical References",
  "Cheat Sheets",
  "NoctFlow"
];

export function slugifyCategory(name) {
  return name
    .toLowerCase()
    .replace(/&/g, "dan")
    .replace(/\+\+/g, "pp")
    .replace(/#/g, "sharp")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
