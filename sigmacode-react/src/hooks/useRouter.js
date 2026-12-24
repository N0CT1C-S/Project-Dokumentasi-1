import { useCallback, useEffect, useState } from "react";

function readHash() {
  const raw = window.location.hash.replace(/^#/, "");
  if (!raw || raw === "/") return "/overview";
  return raw.startsWith("/") ? raw : `/${raw}`;
}

export function useRouter() {
  const [path, setPath] = useState(readHash);

  useEffect(() => {
    const onHashChange = () => setPath(readHash());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const navigate = useCallback((nextPath) => {
    const normalized = nextPath.startsWith("/") ? nextPath : `/${nextPath}`;
    if (window.location.hash !== `#${normalized}`) {
      window.location.hash = `#${normalized}`;
    } else {
      setPath(normalized);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return { path, navigate };
}
