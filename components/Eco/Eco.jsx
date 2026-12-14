import React from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

// Piezas del lenguaje visual de Ecosistema Esencial (public/ecosistema), para
// que la página principal se mueva y se vea igual. Los estilos viven en
// src/App.css (clases eco-*).

// La curva y la distancia de entrada de Ecosistema: suben 40px y se asientan.
export const EASE_OUT = [0.22, 1, 0.36, 1];

/**
 * Portada fija, como los "stage" de Ecosistema: mientras la sección sale por
 * arriba, la imagen se queda quieta (se desplaza hacia abajo lo mismo que sube
 * la página), se acerca un poco y un velo negro la va apagando, así que lo que
 * viene después parece pasar por encima. `ref` va en la sección.
 */
export const usePinnedCover = (ref) => {
  const reducir = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  const mediaY = useTransform(scrollYProgress, [0, 1], ["0%", reducir ? "0%" : "100%"]);
  const mediaScale = useTransform(scrollYProgress, [0, 1], [1, reducir ? 1 : 1.08]);
  const veil = useTransform(scrollYProgress, [0, 0.85], [0, 0.85]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.55], [1, reducir ? 1 : 0]);

  return { mediaY, mediaScale, veil, contentOpacity };
};

/** Aparece subiendo 40px la primera vez que entra en pantalla. */
export const Reveal = ({ as = "div", delay = 0, className = "", children, ...rest }) => {
  const reducir = useReducedMotion();
  const Componente = motion[as] ?? motion.div;

  return (
    <Componente
      initial={reducir ? false : { opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.8, delay, ease: EASE_OUT }}
      className={className}
      {...rest}
    >
      {children}
    </Componente>
  );
};

/** Línea de título que sube desde debajo de su propia máscara. */
export const MaskLine = ({ delay = 0, className = "", children }) => {
  const reducir = useReducedMotion();

  return (
    <span className={`block overflow-hidden ${className}`}>
      <motion.span
        className="block"
        initial={reducir ? false : { y: "105%" }}
        animate={{ y: 0 }}
        transition={{ duration: 1.3, delay, ease: EASE_OUT }}
      >
        {children}
      </motion.span>
    </span>
  );
};

/** Regla dorada que se dibuja de izquierda a derecha. */
export const GoldRule = ({ delay = 0, className = "", inView = false }) => {
  const reducir = useReducedMotion();
  const destino = { scaleX: 1 };

  return (
    <motion.span
      aria-hidden="true"
      className={`eco-gold-rule origin-left ${className}`}
      initial={reducir ? false : { scaleX: 0 }}
      {...(inView
        ? { whileInView: destino, viewport: { once: true } }
        : { animate: destino })}
      transition={{ duration: 1.4, delay, ease: EASE_OUT }}
    />
  );
};

/**
 * Botón de Ecosistema. `to` usa el router; `href` un enlace normal.
 * variant: "line" (borde dorado), "solid" (relleno) o "text" (solo texto).
 */
export const EcoCta = ({
  to,
  href,
  variant = "line",
  size,
  icon: Icon,
  arrow = true,
  className = "",
  children,
  ...rest
}) => {
  const clases = `eco-cta eco-cta--${variant} ${size === "lg" ? "eco-cta--lg" : ""} ${className}`;
  const contenido = (
    <>
      <span className="eco-cta__fill" aria-hidden="true" />
      {Icon && <Icon className="h-4 w-4 flex-none" aria-hidden="true" />}
      <span>{children}</span>
      {arrow && <ArrowUpRight className="eco-cta__arrow h-4 w-4" aria-hidden="true" />}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={clases} {...rest}>
        {contenido}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={clases} {...rest}>
        {contenido}
      </a>
    );
  }

  return (
    <button type="button" className={clases} {...rest}>
      {contenido}
    </button>
  );
};

/**
 * Cabecera de bloque al estilo de Ecosistema: número y etiqueta en dorado,
 * título fino y grande, y una nota opcional en gris.
 */
export const BlockHead = ({ num, label, title, note, className = "" }) => (
  <div className={className}>
    <Reveal as="p" className="eco-meta text-eco-gold">
      {num && <span className="tabular-nums">{num}</span>}
      {num && label && <span className="text-eco-muted"> — </span>}
      {label}
    </Reveal>
    <Reveal as="h2" delay={0.08} className="eco-h2 mt-5 text-eco-fg">
      {title}
    </Reveal>
    {note && (
      <Reveal as="p" delay={0.16} className="eco-body mt-5 max-w-[34em] text-eco-muted">
        {note}
      </Reveal>
    )}
  </div>
);

const DIGITOS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

/**
 * Cifra con odómetro, como las de Ecosistema: cada dígito es una columna del
 * 0 al 9 que rueda hasta su valor al entrar en pantalla, empezando por la
 * derecha. Los demás caracteres ("+", " g") quedan quietos. El lector de
 * pantalla oye el valor completo.
 */
export const Odometer = ({ value, className = "" }) => {
  const reducir = useReducedMotion();
  const caracteres = [...String(value)];
  const totalDigitos = caracteres.filter((c) => /\d/.test(c)).length;
  let posicion = 0;

  return (
    <span className={`inline-flex items-start leading-none ${className}`}>
      <span className="sr-only">{value}</span>
      {caracteres.map((caracter, index) => {
        if (!/\d/.test(caracter)) {
          return (
            <span key={index} aria-hidden="true" className="whitespace-pre">
              {caracter}
            </span>
          );
        }

        // Las columnas de la derecha arrancan primero, como un contador.
        const orden = totalDigitos - 1 - posicion++;
        const destino = { y: `-${Number(caracter)}em` };

        return (
          // El dígito final, invisible, da el ancho de la ventana: así un "1"
          // no ocupa lo mismo que un "8" y la cifra conserva su espaciado.
          <span key={index} aria-hidden="true" className="relative inline-block h-[1em] overflow-hidden leading-none">
            <span className="invisible block leading-none">{caracter}</span>
            <motion.span
              className="absolute inset-x-0 top-0 flex flex-col items-center"
              initial={reducir ? destino : { y: "0em" }}
              whileInView={destino}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: 1.6, delay: 0.15 + orden * 0.12, ease: EASE_OUT }}
            >
              {DIGITOS.map((d) => (
                <span key={d} className="block h-[1em] leading-none">
                  {d}
                </span>
              ))}
            </motion.span>
          </span>
        );
      })}
    </span>
  );
};
