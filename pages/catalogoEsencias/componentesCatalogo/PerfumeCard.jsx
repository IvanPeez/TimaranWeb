import React from "react";
import { ArrowUpRight, Check, Plus, Sparkles } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { AccionesImagen } from "./AccionesImagen";
import {
  esNovedad,
  handleImageError,
  inspiredBy,
  pictureOf,
  singleQuoteMessage,
  tieneFoto,
  whatsappLink,
} from "./catalogUtils";

// Tarjeta al estilo de la referencia "team card": la foto ocupa toda la
// tarjeta y abajo flota un panel de vidrio con la familia y el nombre. Al pasar
// el mouse (o al enfocar con teclado) el panel crece hacia arriba, muestra la
// inspiración y las acciones, y la flecha gira. Las acciones son discretas: el
// protagonismo es de la foto.
export function PerfumeCard({ perfume, isSelected, onToggleSelect, onOpen, index = 0 }) {
  const family =
    perfume.family && perfume.family !== "Desconocido" ? perfume.family : null;

  const alternarSeleccion = (event) => {
    event.stopPropagation();
    onToggleSelect();
  };

  return (
    <article
      className="group relative isolate aspect-[4/5] overflow-hidden rounded-2xl bg-eco-bg2 text-left animate-fade-up"
      style={{ animationDelay: `${Math.min(index, 11) * 40}ms` }}
    >
      {/* Toda la foto abre el detalle */}
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Ver detalle de ${perfume.newName}`}
        className="absolute inset-0 block focus:outline-none"
      >
        <img
          src={pictureOf(perfume)}
          onError={handleImageError}
          alt={perfume.newName}
          loading={index < 4 ? "eager" : "lazy"}
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </button>

      {/* Etiquetas */}
      <div className="pointer-events-none absolute left-2 top-2 flex flex-col items-start gap-1">
        {esNovedad(perfume) && (
          <span className="flex items-center gap-1 rounded-full bg-eco-gold px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-ink">
            <Sparkles className="h-2.5 w-2.5" />
            Novedad
          </span>
        )}
        {perfume.category === "Nicho" && (
          <span className="rounded-full border border-white/20 bg-black/40 px-2 py-0.5 text-[9px] uppercase tracking-[0.16em] text-eco-fg/90 backdrop-blur-md">
            Nicho
          </span>
        )}
      </div>

      {/* Acciones rápidas, pequeñas y translúcidas */}
      <div className="absolute right-2 top-2 flex flex-col items-center gap-1.5">
        <button
          type="button"
          aria-label={isSelected ? "Quitar de mi selección" : "Agregar a mi selección"}
          aria-pressed={isSelected}
          onClick={alternarSeleccion}
          className={`flex h-7 w-7 items-center justify-center rounded-lg border backdrop-blur-md transition-colors duration-300 ${
            isSelected
              ? "border-eco-gold bg-eco-gold text-ink"
              : "border-white/15 bg-black/30 text-eco-fg/85 hover:border-eco-gold hover:text-eco-gold"
          }`}
        >
          {isSelected ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
        </button>

        {/* Llevarse la foto sin abrir el detalle: es el gesto que más repite
            un vendedor mientras recorre la grilla. */}
        {tieneFoto(perfume) && (
          <AccionesImagen perfume={perfume} url={pictureOf(perfume)} variante="tarjeta" />
        )}
      </div>

      {/* Panel de vidrio */}
      <div className="absolute inset-x-2 bottom-2 rounded-xl border border-white/10 bg-ink/55 p-3 backdrop-blur-md transition-colors duration-500 group-hover:bg-ink/70">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            {family && (
              <span className="inline-block max-w-full truncate rounded-full border border-eco-fg/25 px-2 py-0.5 text-[9px] uppercase tracking-[0.16em] text-eco-fg/85">
                {family}
              </span>
            )}
            <h3 className="mt-1.5 truncate text-base font-light leading-tight tracking-[-0.01em] text-eco-fg sm:text-lg">
              {perfume.newName}
            </h3>
          </div>

          <button
            type="button"
            onClick={onOpen}
            aria-label={`Abrir ${perfume.newName}`}
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ink/70 text-eco-fg/85 transition-colors hover:text-eco-gold"
          >
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-500 ease-out group-hover:rotate-180" />
          </button>
        </div>

        {/* Parte que se despliega: grid 0fr -> 1fr anima la altura real */}
        <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-focus-within:grid-rows-[1fr] group-hover:grid-rows-[1fr]">
          <div className="min-h-0 overflow-hidden">
            <p className="pt-2 text-xs leading-snug text-eco-fg/70">
              Inspirada en {inspiredBy(perfume.name)}
            </p>
            <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-eco-muted">
              {[perfume.gender, perfume.category].filter(Boolean).join(" · ")}
            </p>

            <div className="mt-3 flex items-center gap-4 border-t border-white/10 pt-2.5 text-[11px]">
              <button
                type="button"
                onClick={alternarSeleccion}
                className={`flex items-center gap-1.5 transition-colors ${
                  isSelected ? "text-eco-gold" : "text-eco-fg/75 hover:text-eco-gold"
                }`}
              >
                {isSelected ? <Check className="h-3 w-3" /> : <Plus className="h-3 w-3" />}
                {isSelected ? "En selección" : "Cotizar"}
              </button>
              <a
                href={whatsappLink(singleQuoteMessage(perfume))}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Consultar ${perfume.newName} por WhatsApp`}
                className="flex items-center gap-1.5 text-eco-fg/75 transition-colors hover:text-[#25D366]"
              >
                <FaWhatsapp className="h-3 w-3" />
                Consultar
              </a>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
