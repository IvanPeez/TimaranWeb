import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import { Link as ScrollLink } from "react-scroll";
import { ChevronDown, Menu, X } from "lucide-react";
import logoNav from "../../resources/SVG/logoNav.svg";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaWhatsapp,
} from "react-icons/fa";
import { advisorMessage, whatsappLink } from "../../utils/contacto";
import { EcoCta } from "../Eco/Eco";

// Las dos puertas de entrada al catálogo, tal como se ven en el menú "Productos".
const PRODUCTOS = [
  {
    to: "/esencias",
    titulo: "Esencias",
    descripcion: "869 fragancias de autor, filtrables por familia y género.",
  },
  {
    to: "/envases",
    titulo: "Insumos",
    descripcion: "Envases, alcohol, fijadores y maquinaria para producir.",
  },
];

// "Novedades" es otra página (la landing de las últimas fragancias, en public/novedades): se abre
// con un enlace normal, no con el router, y lleva la base del sitio (/ en Vercel, /TimaranWeb/ en
// GitHub Pages). Acaba en "/" porque la página usa rutas relativas.
const NOVEDADES = `${import.meta.env.BASE_URL}novedades/`;
// "Ecosistema" igual: la landing de las líneas de hogar, textil, mascotas y cuidado corporal,
// exportada desde el repositorio ecosistema-esencial a public/ecosistema.
const ECOSISTEMA = `${import.meta.env.BASE_URL}ecosistema/`;

const SECCIONES = [
  { to: "nosotros", label: "Nosotros" },
  { to: "contacto", label: "Contacto" },
];

const REDES = [
  {
    href: "https://www.instagram.com/distribuciones_timaran?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==",
    icon: FaInstagram,
    label: "Instagram",
  },
  {
    href: "https://facebook.com",
    icon: FaFacebook,
    label: "Facebook",
  },
  {
    href: "https://linkedin.com",
    icon: FaLinkedin,
    label: "LinkedIn",
  },
];

const Navbar = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isProductsOpen, setIsProductsOpen] = useState(false);
  const [isMobileProductsOpen, setIsMobileProductsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const productsRef = useRef(null);

  // La barra queda siempre visible: el botón de WhatsApp es el único CTA
  // permanente de la página y antes desaparecía justo al hacer scroll.
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Cierra el menú de productos al hacer click afuera o con Escape
  useEffect(() => {
    if (!isProductsOpen) return undefined;

    const handleClickOutside = (event) => {
      if (productsRef.current && !productsRef.current.contains(event.target)) {
        setIsProductsOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setIsProductsOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isProductsOpen]);

  // Con el menú abierto el fondo no debe desplazarse: además de ser molesto,
  // el scroll cambiaba el fondo de la barra y arrastraba al drawer con ella.
  useEffect(() => {
    if (!isSidebarOpen) return undefined;

    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = overflow;
    };
  }, [isSidebarOpen]);

  const closeAll = () => {
    setIsSidebarOpen(false);
    setIsProductsOpen(false);
    setIsMobileProductsOpen(false);
  };

  return (
    <nav
      className={`fixed z-50 w-full text-white transition-all duration-300 ${
        isScrolled || isProductsOpen
          ? "border-b border-eco-line bg-ink/90 backdrop-blur-xl"
          : "border-b border-transparent bg-gradient-to-b from-black/60 to-transparent"
      }`}
    >
      <div className="eco-container">
        <div className="flex h-16 items-center justify-between">
          <Link to="/" onClick={closeAll} aria-label="Inicio" className="shrink-0">
            <img src={logoNav} alt="Distribuciones Timarán" className="h-10 w-auto shrink-0" />
          </Link>

          {/* Menú desktop */}
          <ul className="hidden items-center gap-6 lg:flex xl:gap-8">
            <li>
              <ScrollLink
                to="home"
                smooth={true}
                duration={500}
                offset={-70}
                className="eco-meta eco-link cursor-pointer text-eco-fg/75"
              >
                Inicio
              </ScrollLink>
            </li>

            {/* Productos: despliega Esencias / Insumos */}
            <li className="relative" ref={productsRef}>
              <button
                type="button"
                onClick={() => setIsProductsOpen((prev) => !prev)}
                aria-expanded={isProductsOpen}
                aria-haspopup="true"
                className={`eco-meta flex items-center gap-1.5 transition-colors ${
                  isProductsOpen ? "text-eco-gold" : "text-eco-fg/75 hover:text-eco-fg"
                }`}
              >
                Productos
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-300 ${
                    isProductsOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {isProductsOpen && (
                <div className="absolute left-1/2 top-full z-50 mt-5 w-80 -translate-x-1/2 overflow-hidden border border-eco-line bg-eco-bg2/95 p-2 shadow-2xl shadow-black/60 backdrop-blur-xl">
                  {PRODUCTOS.map((producto) => (
                    <Link
                      key={producto.to}
                      to={producto.to}
                      onClick={closeAll}
                      className="group block border-b border-eco-line px-4 py-4 text-left transition-colors last:border-b-0 hover:bg-white/[0.04]"
                    >
                      <span className="eco-h3 block font-light text-eco-fg transition-colors group-hover:text-eco-gold">
                        {producto.titulo}
                      </span>
                      <span className="mt-1.5 block text-xs leading-relaxed text-eco-muted">
                        {producto.descripcion}
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </li>

            <li>
              <a
                href={NOVEDADES}
                className="eco-meta eco-link text-eco-fg/75"
              >
                Novedades
              </a>
            </li>

            <li>
              <a
                href={ECOSISTEMA}
                className="eco-meta eco-link text-eco-fg/75"
              >
                Ecosistema
              </a>
            </li>

            {SECCIONES.map((seccion) => (
              <li key={seccion.to}>
                <ScrollLink
                  to={seccion.to}
                  smooth={true}
                  duration={500}
                  offset={-70}
                  className="eco-meta eco-link cursor-pointer text-eco-fg/75"
                >
                  {seccion.label}
                </ScrollLink>
              </li>
            ))}
          </ul>

          {/* Redes + CTA desktop */}
          <div className="hidden items-center gap-5 lg:flex">
            <div className="hidden items-center gap-5 xl:flex">
            {REDES.map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="text-eco-fg/75 transition-colors duration-300 hover:text-eco-gold"
              >
                <Icon size={16} />
              </a>
            ))}
            </div>
            <EcoCta
              href={whatsappLink(advisorMessage())}
              target="_blank"
              rel="noopener noreferrer"
              icon={FaWhatsapp}
              arrow={false}
              className="!min-h-10 !px-4"
            >
              Cotizar
            </EcoCta>
          </div>

          {/* Botón de menú móvil */}
          <button
            type="button"
            onClick={() => setIsSidebarOpen(true)}
            aria-label="Abrir menú"
            className="flex h-10 w-10 items-center justify-center border border-eco-line text-eco-fg lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Menú móvil: se monta en el body porque al hacer scroll el <nav> gana
          backdrop-blur y eso vuelve a la barra el bloque contenedor de sus
          descendientes fixed, dejando el drawer encerrado en sus 64px. */}
      {createPortal(
        <div
          data-lenis-prevent
          className={`fixed inset-0 z-50 lg:hidden ${
            isSidebarOpen ? "pointer-events-auto" : "pointer-events-none"
          }`}
        >
          <div
            onClick={closeAll}
            className={`absolute inset-0 bg-black/75 transition-opacity duration-300 ${
              isSidebarOpen ? "opacity-100" : "opacity-0"
            }`}
          />

          <div
            className={`absolute inset-y-0 left-0 flex w-80 max-w-[85vw] flex-col border-r border-eco-line bg-ink transition-transform duration-300 ease-out ${
              isSidebarOpen ? "translate-x-0" : "-translate-x-full"
            }`}
          >
            <div className="flex items-center justify-between border-b border-eco-line px-5 py-4">
              <img src={logoNav} alt="Distribuciones Timarán" className="h-8 w-auto" />
              <button
                type="button"
                onClick={closeAll}
                aria-label="Cerrar menú"
                className="flex h-10 w-10 items-center justify-center border border-eco-line text-eco-fg/80"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto overscroll-contain px-5 py-4">
              <ScrollLink
                to="home"
                smooth={true}
                duration={500}
                offset={-70}
                onClick={closeAll}
                className="eco-h3 block cursor-pointer border-b border-eco-line py-4 text-left font-light text-eco-fg"
              >
                Inicio
              </ScrollLink>

              {/* Productos desplegable */}
              <button
                type="button"
                onClick={() => setIsMobileProductsOpen((prev) => !prev)}
                aria-expanded={isMobileProductsOpen}
                className="eco-h3 flex w-full items-center justify-between border-b border-eco-line py-4 text-left font-light text-eco-fg"
              >
                Productos
                <ChevronDown
                  className={`h-4 w-4 text-white/50 transition-transform duration-300 ${
                    isMobileProductsOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {isMobileProductsOpen && (
                <div className="space-y-1 border-b border-eco-line py-2 pl-4">
                  {PRODUCTOS.map((producto) => (
                    <Link
                      key={producto.to}
                      to={producto.to}
                      onClick={closeAll}
                      className="block py-2.5"
                    >
                      <span className="eco-meta block text-eco-gold">
                        {producto.titulo}
                      </span>
                      <span className="mt-1 block text-xs text-eco-muted">
                        {producto.descripcion}
                      </span>
                    </Link>
                  ))}
                </div>
              )}

              <a
                href={NOVEDADES}
                onClick={closeAll}
                className="eco-h3 block border-b border-eco-line py-4 text-left font-light text-eco-fg"
              >
                Novedades
              </a>

              <a
                href={ECOSISTEMA}
                onClick={closeAll}
                className="eco-h3 block border-b border-eco-line py-4 text-left font-light text-eco-fg"
              >
                Ecosistema
              </a>

              {SECCIONES.map((seccion) => (
                <ScrollLink
                  key={seccion.to}
                  to={seccion.to}
                  smooth={true}
                  duration={500}
                  offset={-70}
                  onClick={closeAll}
                  className="eco-h3 block cursor-pointer border-b border-eco-line py-4 text-left font-light text-eco-fg"
                >
                  {seccion.label}
                </ScrollLink>
              ))}
            </nav>

            <div className="border-t border-eco-line px-5 py-5">
              <EcoCta
                href={whatsappLink(advisorMessage())}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeAll}
                variant="solid"
                icon={FaWhatsapp}
                arrow={false}
                className="w-full"
              >
                Cotizar por WhatsApp
              </EcoCta>

              <div className="mt-5 flex justify-center gap-6">
                {REDES.map(({ href, icon: Icon, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="text-eco-fg/70 transition-colors duration-300 hover:text-eco-gold"
                  >
                    <Icon size={20} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}
    </nav>
  );
};

export default Navbar;
