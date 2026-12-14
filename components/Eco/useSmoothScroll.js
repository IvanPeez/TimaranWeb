import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

/**
 * Scroll suave con inercia, con la misma configuración de Ecosistema
 * (public/ecosistema): Lenis con anclas y toque sincronizado. Se apaga si el
 * sistema pide reducir el movimiento. Los paneles con scroll propio (modal,
 * menú móvil) llevan data-lenis-prevent para no robarles la rueda.
 */
const useSmoothScroll = () => {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const lenis = new Lenis({
      autoRaf: true,
      anchors: true,
      syncTouch: true,
      syncTouchLerp: 0.09,
    });

    return () => lenis.destroy();
  }, []);
};

export default useSmoothScroll;
