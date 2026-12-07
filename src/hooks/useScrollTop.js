import { useEffect } from "react";

export default function useScrollTop(pathname) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);
}
