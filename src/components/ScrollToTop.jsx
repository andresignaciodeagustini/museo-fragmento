import { useEffect, useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";

// Al cambiar de página, la vista arranca desde arriba.
// Si la dirección trae un ancla (#socios), baja hasta esa sección.
export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  // Evita que el navegador "recuerde" la posición anterior al recargar
  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  }, []);

  useLayoutEffect(() => {
    if (hash) {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (el) {
        el.scrollIntoView({ block: "start" });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}
