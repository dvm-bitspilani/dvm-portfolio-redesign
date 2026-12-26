import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToTop() {
  const { pathname } = useLocation();
  const page = pathname.replace(/^\/projects\/.*$/, "/projects");

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant", // or simply use window.scrollTo(0, 0)
    });
  }, [page]);

  return null;
}
