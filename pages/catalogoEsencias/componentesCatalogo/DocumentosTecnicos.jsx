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

  return (
    <div>
      <h3 className="text-xs uppercase tracking-[0.22em] text-white/60">
        Documentación
      </h3>

      {disponibles.length > 0 ? (
        <div className="mt-3 grid gap-2 sm:grid-cols-3">
          {disponibles.map(({ clave, titulo, archivo }) => (
            <a
              key={clave}
              href={docs[clave]}
              download={nombreArchivo(perfume, archivo)}
              className="group flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2.5 text-sm text-white/85 transition-colors hover:border-champagne/60 hover:text-champagne"
            >
              <FileText className="h-4 w-4 shrink-0 text-champagne/80" />
              <span className="flex-1 leading-tight">{titulo}</span>
              <Download className="h-3.5 w-3.5 shrink-0 text-white/40 transition-colors group-hover:text-champagne" />
            </a>
          ))}
        </div>
      ) : (
        <a
          href={whatsappLink(mensajeSolicitud(perfume))}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2.5 text-sm text-white/75 transition-colors hover:border-champagne/60 hover:text-champagne"
        >
          <FaWhatsapp className="h-4 w-4" />
          Solicitar fichas por WhatsApp
        </a>
      )}
    </div>
  );
}
