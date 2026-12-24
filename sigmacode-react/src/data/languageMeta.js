export const LANGUAGE_COLORS = {
  HTML: "var(--lang-html, #c24e2c)",
  CSS: "var(--lang-css, #1466a3)",
  JavaScript: "var(--lang-javascript, #a34e00)",
  Rust: "var(--lang-rust, #9c5b3b)",
  Kotlin: "var(--lang-kotlin, #5b3ec2)",
  "C++": "var(--lang-cpp, #0a4f91)",
  "C#": "var(--lang-csharp, #4b2db5)",
  Python: "var(--lang-python, #276a9b)",
  Golang: "var(--lang-golang, #097d99)",
  Flutter: "var(--lang-flutter, #0a5596)"
};

export const LANGUAGE_CHART_COLORS = {
  HTML: "var(--chart-lang-html, var(--lang-html))",
  CSS: "var(--chart-lang-css, var(--lang-css))",
  JavaScript: "var(--chart-lang-javascript, var(--lang-javascript))",
  Rust: "var(--chart-lang-rust, var(--lang-rust))",
  Kotlin: "var(--chart-lang-kotlin, var(--lang-kotlin))",
  "C++": "var(--chart-lang-cpp, var(--lang-cpp))",
  "C#": "var(--chart-lang-csharp, var(--lang-csharp))",
  Python: "var(--chart-lang-python, var(--lang-python))",
  Golang: "var(--chart-lang-golang, var(--lang-golang))",
  Flutter: "var(--chart-lang-flutter, var(--lang-flutter))"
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

export function getLanguageChartColor(category, fallback = "var(--chart-3)") {
  return LANGUAGE_CHART_COLORS[category] || fallback;
}

export function isLanguageCategory(category) {
  return Object.prototype.hasOwnProperty.call(LANGUAGE_COLORS, category);
}
