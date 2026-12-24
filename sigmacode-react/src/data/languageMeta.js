export const LANGUAGE_COLORS = {
  HTML: "#E34F26",
  CSS: "#1572B6",
  JavaScript: "#F7DF1E",
  Rust: "#DEA584",
  Kotlin: "#7F52FF",
  "C++": "#00599C",
  "C#": "#512BD4",
  Python: "#3776AB",
  Golang: "#00ADD8",
  Flutter: "#02569B"
};

export const LANGUAGE_DOCS_URL = {
  HTML: "https://developer.mozilla.org/en-US/docs/Web/HTML",
  CSS: "https://developer.mozilla.org/en-US/docs/Web/CSS",
  JavaScript: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
  Rust: "https://doc.rust-lang.org/book/",
  Kotlin: "https://kotlinlang.org/docs/home.html",
  "C++": "https://en.cppreference.com/",
  "C#": "https://learn.microsoft.com/en-us/dotnet/csharp/",
  Python: "https://docs.python.org/3/",
  Golang: "https://go.dev/doc/",
  Flutter: "https://docs.flutter.dev/"
};

export function getLanguageColor(category, fallback = "var(--chart-3)") {
  return LANGUAGE_COLORS[category] || fallback;
}

export function isLanguageCategory(category) {
  return Object.prototype.hasOwnProperty.call(LANGUAGE_COLORS, category);
}
