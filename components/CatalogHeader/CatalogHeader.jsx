import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import logoNav from "../../resources/SVG/logoNav.svg";
import { advisorMessage, whatsappLink } from "../../utils/contacto";
import { EcoCta } from "../Eco/Eco";

/**
 * Barra superior compartida por las tres vistas de catálogo. Garantiza que
 * ninguna sea un callejón sin salida: siempre hay vuelta al inicio y WhatsApp.
 */
const CatalogHeader = ({ titulo, mensaje }) => {
  return (
    <header className="sticky top-0 z-50 h-14 shrink-0 border-b border-eco-line bg-ink/90 backdrop-blur-xl">
      <div className="eco-container flex h-full items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3">
          <Link
            to="/"
            className="flex items-center gap-3 text-white/60 transition-colors hover:text-eco-fg"
            aria-label="Volver al inicio"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" />
            <img
              src={logoNav}
              alt="Distribuciones Timarán"
              className="h-7 w-auto"
            />
          </Link>
          {titulo && (
            <span className="eco-meta hidden truncate border-l border-eco-line pl-4 text-eco-muted sm:inline">
              {titulo}
            </span>
          )}
        </div>

        <EcoCta
          href={whatsappLink(mensaje || advisorMessage())}
          target="_blank"
          rel="noopener noreferrer"
          icon={FaWhatsapp}
          arrow={false}
          className="!min-h-9 shrink-0 !px-4"
        >
          <span className="hidden sm:inline">Hablar con un asesor</span>
          <span className="sm:hidden">Asesor</span>
        </EcoCta>
      </div>
    </header>
  );
};

export default CatalogHeader;
