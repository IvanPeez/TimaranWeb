import React, { useEffect } from "react";
import { Check, Plus, X } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { AccionesImagen } from "./AccionesImagen";
import { DocumentosTecnicos } from "./DocumentosTecnicos";
import {
  DISCLAIMER,
  PRESENTACIONES,
  esNovedad,
  handleImageError,
  inspiredBy,
  pictureOf,
  singleQuoteMessage,
  tieneFoto,
  whatsappLink,
} from "./catalogUtils";

const BENEFICIOS = [
  { text: "Alta concentración y fijación prolongada" },
  { text: "Calidad constante lote a lote" },
  { text: "Envíos a todo el país" },
];

export function PerfumeModal({ perfume, onClose, isSelected, onToggleSelect }) {
  useEffect(() => {
    if (!perfume) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [perfume, onClose]);

  if (!perfume) return null;

  const tags = [perfume.gender, perfume.category, perfume.family].filter(
    (tag) => tag && tag !== "Desconocido"
  );

  // Ficha "de un vistazo": tamaño fijo acotado al alto de la pantalla y todo
  // el contenido condensado en una columna sin scroll. El scroll interno solo
  // queda como red de seguridad en pantallas muy bajas.
  return (
    <div
      className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={perfume.newName}
    >
      <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />

      <div className="relative grid h-[100svh] w-full grid-rows-[minmax(0,30svh)_minmax(0,1fr)] [@media(max-height:700px)]:grid-rows-[minmax(0,22svh)_minmax(0,1fr)] overflow-hidden rounded-t-2xl border border-eco-line bg-eco-bg2 animate-fade-up sm:rounded-2xl sm:h-[min(40rem,90svh)] sm:w-auto sm:max-w-[min(64rem,96vw)] sm:grid-cols-[auto_minmax(22rem,34rem)] sm:grid-rows-1">
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar"
          className="absolute right-3 top-3 z-20 flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-black/40 text-eco-fg/85 backdrop-blur-md transition-colors hover:border-eco-gold hover:text-eco-gold"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Imagen */}
        <div className="relative min-h-0 overflow-hidden bg-ink sm:aspect-[9/16] sm:h-full">
          <img
            src={pictureOf(perfume)}
            onError={handleImageError}
            alt={perfume.newName}
            className="h-full w-full object-cover"
          />
          {esNovedad(perfume) && (
            <span className="absolute left-3 top-3 rounded-full bg-eco-gold px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-ink">
              Novedad
            </span>
          )}
        </div>

        {/* Detalle */}
        <div className="flex min-h-0 flex-col gap-3 overflow-y-auto overscroll-contain px-5 py-4 text-left sm:gap-5 sm:p-8">
          <div className="pr-8">
            <p className="eco-meta text-eco-gold">Esencia de autor</p>
            <h2 className="mt-2 text-[clamp(1.75rem,3.4vw,3rem)] font-light leading-none tracking-[-0.03em] text-eco-fg">
              {perfume.newName}
            </h2>
            <p className="mt-2 text-sm text-eco-muted">
              Inspirada en <span className="text-eco-fg/85">{inspiredBy(perfume.name)}</span>
            </p>
            {tags.length > 0 && (
              <p className="mt-2 text-[11px] uppercase tracking-[0.16em] text-eco-fg/60">
                {tags.join(" · ")}
              </p>
            )}
          </div>

          <div className="border-t border-eco-line pt-3 sm:pt-4">
            <h3 className="eco-meta text-eco-muted">Presentaciones</h3>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {PRESENTACIONES.map((item) => (
                <span
                  key={item.label}
                  title={item.note}
                  className={`rounded-full border px-2.5 py-1 text-xs tabular-nums ${
                    item.note ? "border-eco-gold/40 text-eco-gold" : "border-eco-line text-eco-fg/80"
                  }`}
                >
                  {item.label}
                </span>
              ))}
            </div>
            <p className="mt-2 text-[11px] leading-snug text-eco-muted">
              El precio por gramo disminuye a mayor volumen.
            </p>
          </div>

          <DocumentosTecnicos perfume={perfume} />

          {tieneFoto(perfume) && (
            <div>
              <h3 className="eco-meta text-eco-muted">Imagen para el cliente</h3>
              <div className="mt-2">
                <AccionesImagen perfume={perfume} url={pictureOf(perfume)} variante="compacta" />
              </div>
            </div>
          )}

          {/* Acciones: discretas, al pie */}
          <div className="mt-auto border-t border-eco-line pt-3 sm:pt-4">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <a
                href={whatsappLink(singleQuoteMessage(perfume))}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-eco-gold/50 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.18em] text-eco-gold transition-colors hover:border-eco-gold hover:bg-eco-gold hover:text-ink"
              >
                <FaWhatsapp className="h-3.5 w-3.5" />
                Solicitar precio
              </a>
              <button
                type="button"
                onClick={onToggleSelect}
                aria-pressed={isSelected}
                className={`inline-flex items-center gap-1.5 text-xs transition-colors ${
                  isSelected ? "text-eco-gold" : "text-eco-fg/70 hover:text-eco-gold"
                }`}
              >
                {isSelected ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                {isSelected ? "En mi selección" : "Agregar a la selección"}
              </button>
            </div>

            <p className="mt-3 hidden text-[11px] text-eco-fg/55 sm:block">
              {BENEFICIOS.map(({ text }) => text).join(" · ")}
            </p>
            <p className="mt-2.5 text-[10px] leading-snug text-eco-muted sm:mt-1.5">{DISCLAIMER}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
