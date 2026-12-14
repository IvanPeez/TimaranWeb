import React from "react";
import { Download, FileText } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { documentos } from "../../../src/services/documentos";
import { plantillaCotizacion, whatsappLink } from "../../../utils/contacto";

// Orden y nombre visible de cada documento.
const TIPOS = [
  { clave: "ft", titulo: "Ficha técnica", archivo: "Ficha tecnica" },
  { clave: "hds", titulo: "Hoja de seguridad", archivo: "Hoja de seguridad" },
  { clave: "ca", titulo: "Certificado de análisis", archivo: "Certificado de analisis" },
];

const nombreArchivo = (perfume, archivo) =>
  `${archivo} - ${perfume.newName.trim()}.pdf`;

const mensajeSolicitud = (perfume) =>
  plantillaCotizacion({
    observaciones: `Solicito la ficha técnica y la hoja de seguridad de ${perfume.newName.trim()}.`,
  });

export function DocumentosTecnicos({ perfume }) {
  const docs = documentos[perfume.id];
  const disponibles = docs ? TIPOS.filter(({ clave }) => docs[clave]) : [];

  // Fila de enlaces discretos: la ficha debe leerse sin scroll.
  const enlace =
    "flex items-center gap-1.5 text-xs text-eco-fg/70 transition-colors hover:text-eco-gold";

  return (
    <div>
      <h3 className="eco-meta text-eco-muted">Documentación</h3>

      {disponibles.length > 0 ? (
        <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1">
          {disponibles.map(({ clave, titulo, archivo }) => (
            <a
              key={clave}
              href={docs[clave]}
              download={nombreArchivo(perfume, archivo)}
              className={enlace}
            >
              <FileText className="h-3.5 w-3.5 text-eco-gold/80" />
              {titulo}
              <Download className="h-3 w-3 text-eco-muted" />
            </a>
          ))}
        </div>
      ) : (
        <a
          href={whatsappLink(mensajeSolicitud(perfume))}
          target="_blank"
          rel="noopener noreferrer"
          className={`mt-2 ${enlace}`}
        >
          <FaWhatsapp className="h-3.5 w-3.5" />
          Solicitar fichas técnicas por WhatsApp
        </a>
      )}
    </div>
  );
}
