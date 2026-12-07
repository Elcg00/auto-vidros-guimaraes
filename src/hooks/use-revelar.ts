import { useEffect, useRef } from "react";

/** Adiciona a classe "revelado" quando o elemento entra na tela (animação suave). */
export function useRevelar<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      el.classList.add("revelado");
      return;
    }
    const obs = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("revelado");
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    el.querySelectorAll(".revelar").forEach((n) => obs.observe(n));
    if (el.classList.contains("revelar")) obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}
