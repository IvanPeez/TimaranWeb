import React, { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Link as ScrollLink } from "react-scroll";
import { EASE_OUT, EcoCta, GoldRule, MaskLine, usePinnedCover } from "../Eco/Eco";
import logoFull from "../../resources/SVG/logoFull.svg";
import HeroVid from "../../resources/vid/hero-optimized.mp4";
import HeroPoster from "../../resources/optimized/hero-poster.webp";

const Hero = () => {
  const [cargarVideo, setCargarVideo] = useState(false);
  const reducir = useReducedMotion();
  const portadaRef = useRef(null);
  const { mediaY, mediaScale, veil, contentOpacity } = usePinnedCover(portadaRef);

  useEffect(() => {
    const esEscritorio = window.matchMedia("(min-width: 768px)").matches;
    const reducirMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const conexion = navigator.connection;
    if (!esEscritorio || reducirMovimiento || conexion?.saveData || /(^|-)2g$/.test(conexion?.effectiveType || "")) return undefined;

    // Let the poster and page resources finish before starting the video.
    let timer;
    const cargar = () => { timer = window.setTimeout(() => setCargarVideo(true), 1500); };
    if (document.readyState === "complete") cargar();
    else window.addEventListener("load", cargar, { once: true });
    return () => {
      window.removeEventListener("load", cargar);
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <div id="home" ref={portadaRef} className="relative isolate min-h-[100svh] w-full overflow-hidden bg-ink">
      {/* Imagen y video: quedan fijos mientras la portada sale (ver usePinnedCover) */}
      <motion.div aria-hidden="true" className="absolute inset-0 will-change-transform" style={{ y: mediaY, scale: mediaScale }}>
      <img
        src={HeroPoster}
        fetchpriority="high"
        decoding="async"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
      />

      {cargarVideo && (
        <video
          className="absolute inset-0 h-full w-full object-cover"
          poster={HeroPoster}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          aria-hidden="true"
        >
          <source src={HeroVid} type="video/mp4" />
        </video>
      )}
      </motion.div>

      {/* Velo que apaga la portada a medida que se avanza */}
      <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1] bg-ink" style={{ opacity: veil }} />

      {/* Sombra de portada de Ecosistema: velo arriba y fundido a negro abajo. */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to top, var(--color-bg) 0%, var(--veil) 38%, transparent 72%), linear-gradient(to bottom, var(--veil) 0%, transparent 28%)",
        }}
      />

      <motion.div style={{ opacity: contentOpacity }} className="eco-container relative z-10 grid min-h-[100svh] grid-rows-[auto_1fr_auto_auto_auto] text-left">
        {/* Fila superior: año y lema, como la portada de Ecosistema */}
        <motion.div
          initial={reducir ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.9, ease: EASE_OUT }}
          className="eco-meta flex justify-end pt-24 text-eco-fg/80 sm:justify-between"
        >
          <span className="hidden sm:inline">Cali · Colombia</span>
          <span className="tracking-[0.4em]">Consume más esencia</span>
        </motion.div>

        <h1 className="row-start-3 grid text-eco-fg" style={{ fontSize: "clamp(2.75rem, min(12.5vw, 22svh), 13rem)", fontWeight: 400, letterSpacing: "var(--tracking-hero)", lineHeight: 0.9 }}>
          <span className="sr-only">Distribuciones Timaran</span>
          <MaskLine className="pb-[0.06em]" delay={0.15}>
            <span aria-hidden="true">Distribuciones</span>
          </MaskLine>
          <GoldRule className="mb-4 mt-3 w-full" delay={0.6} />
          <MaskLine className="justify-self-end pb-[0.06em]" delay={0.3}>
            <span aria-hidden="true">Timaran</span>
          </MaskLine>
        </h1>

        <motion.p
          initial={reducir ? false : { opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.8, ease: EASE_OUT }}
          className="eco-body row-start-4 mt-6 max-w-[46ch] text-eco-fg/90"
        >
          Insumos para perfumería fina: esencias, envases y todo lo que necesitas
          para crear tu propia línea. Desde 120 gramos, con asesoría de
          principio a fin.
        </motion.p>

        {/* Fila inferior: logo y acciones */}
        <motion.div
          initial={reducir ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.1, ease: EASE_OUT }}
          className="row-start-5 flex flex-col gap-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-10 sm:flex-row sm:items-center sm:justify-between"
        >
          <img src={logoFull} alt="" aria-hidden="true" className="hidden h-auto w-28 sm:block" />

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <EcoCta to="/esencias" variant="solid" size="lg">
              Ver esencias
            </EcoCta>
            <EcoCta to="/envases" variant="line" size="lg">
              Insumos y envases
            </EcoCta>
            {/* Sin botón de WhatsApp aquí: la barra ya muestra "Cotizar" y en
                móvil aparece el botón flotante. */}
          </div>
        </motion.div>
      </motion.div>

      {/* Indicador de scroll: se apaga con el resto de la portada */}
      <motion.div style={{ opacity: contentOpacity }} className="relative z-10">
      <ScrollLink
        to="products"
        smooth={true}
        duration={500}
        offset={-70}
        className="eco-meta absolute bottom-6 left-1/2 hidden -translate-x-1/2 cursor-pointer text-eco-fg/50 transition-colors hover:text-eco-gold lg:block"
        aria-label="Ver productos"
      >
        Explorar
      </ScrollLink>
      </motion.div>
    </div>
  );
};

export default Hero;
