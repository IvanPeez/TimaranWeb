import React, { useMemo, useState } from "react";
import { ArrowUpRight, ChevronDown, Search, X } from "lucide-react";
import { advisorMessage, whatsappLink } from "./catalogUtils";

// Panel de filtros del catálogo, al estilo de un sidebar de aplicación: grupos
// con etiqueta en mayúsculas, filas con su conteo a la derecha y la opción
// activa en dorado. En escritorio vive fijo a la izquierda; en móvil se abre
// como cajón con el mismo contenido (ver `variante`).

// Grupos largos (familia, inspiración): se muestran primero las opciones con
// más esencias y el resto se despliega con un buscador propio.
const VISIBLES = 6;

const alternar = (valores, valor) =>
  valores.includes(valor) ? valores.filter((v) => v !== valor) : [...valores, valor];

function Fila({ etiqueta, conteo, activa, onClick }) {
  const vacia = conteo === 0 && !activa;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={activa}
      disabled={vacia}
      className={`group flex w-full items-center gap-3 rounded-lg border px-2.5 py-[0.4rem] text-left text-sm transition-colors duration-200 ${
        activa
          ? "border-eco-line bg-white/[0.04] text-eco-gold"
          : "border-transparent text-eco-fg/80 hover:bg-white/[0.03] hover:text-eco-fg"
      } disabled:cursor-default disabled:opacity-35`}
    >
      {/* Indicador: cuadro hueco que se rellena en dorado */}
      <span
        aria-hidden="true"
        className={`h-2 w-2 shrink-0 rounded-[3px] border transition-colors duration-200 ${
          activa ? "border-eco-gold bg-eco-gold" : "border-eco-fg/40 group-hover:border-eco-fg/70"
        }`}
      />
      <span className="min-w-0 flex-1 truncate">{etiqueta}</span>
      <span className={`text-xs tabular-nums ${activa ? "text-eco-gold" : "text-eco-muted"}`}>
        {conteo}
      </span>
    </button>
  );
}

function Grupo({ titulo, opciones, conteos, seleccion, onChange, largo = false, extra }) {
  const [abierto, setAbierto] = useState(true);
  const [verTodas, setVerTodas] = useState(false);
  const [busqueda, setBusqueda] = useState("");

  // Las opciones con más esencias primero; las activas siempre a la vista.
  const ordenadas = useMemo(() => {
    const lista = [...opciones];
    if (largo) lista.sort((a, b) => (conteos.get(b) ?? 0) - (conteos.get(a) ?? 0) || a.localeCompare(b, "es"));
    return lista;
  }, [opciones, conteos, largo]);

  const visibles = useMemo(() => {
    if (!largo) return ordenadas;
    if (verTodas) {
      const q = busqueda.trim().toLowerCase();
      return q ? ordenadas.filter((o) => o.toLowerCase().includes(q)) : ordenadas;
    }
    const base = ordenadas.slice(0, VISIBLES);
    return [...base, ...seleccion.filter((s) => !base.includes(s))];
  }, [largo, ordenadas, verTodas, busqueda, seleccion]);

  const total = ordenadas.reduce((suma, o) => suma + (conteos.get(o) ?? 0), 0);

  return (
    <section className="border-t border-eco-line py-4 first:border-t-0 first:pt-0">
      <button
        type="button"
        onClick={() => setAbierto((v) => !v)}
        aria-expanded={abierto}
        className="flex w-full items-center justify-between px-2.5 pb-2 text-left"
      >
        <span className="eco-meta text-eco-muted">
          {titulo}
          {seleccion.length > 0 && <span className="ml-2 text-eco-gold">{seleccion.length}</span>}
        </span>
        <ChevronDown
          className={`h-3.5 w-3.5 text-eco-muted transition-transform duration-300 ${abierto ? "" : "-rotate-90"}`}
          aria-hidden="true"
        />
      </button>

      {abierto && (
        <div className="space-y-px">
          <Fila
            etiqueta="Todas"
            conteo={total}
            activa={seleccion.length === 0}
            onClick={() => onChange([])}
          />
          {extra}

          {largo && verTodas && (
            <div className="relative my-1.5">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-eco-muted" />
              <input
                type="text"
                value={busqueda}
                onChange={(event) => setBusqueda(event.target.value)}
                placeholder={`Buscar en ${titulo.toLowerCase()}`}
                className="w-full rounded-lg border border-eco-line bg-transparent py-1.5 pl-8 pr-2 text-xs text-eco-fg placeholder:text-eco-muted focus:border-eco-gold/60 focus:outline-none"
              />
            </div>
          )}

          <div className={largo && verTodas ? "max-h-64 space-y-px overflow-y-auto overscroll-contain pr-1" : "space-y-px"}>
            {visibles.map((opcion) => (
              <Fila
                key={opcion}
                etiqueta={opcion}
                conteo={conteos.get(opcion) ?? 0}
                activa={seleccion.includes(opcion)}
                onClick={() => onChange(alternar(seleccion, opcion))}
              />
            ))}
            {largo && verTodas && visibles.length === 0 && (
              <p className="px-2.5 py-2 text-xs text-eco-muted">Sin coincidencias</p>
            )}
          </div>

          {largo && ordenadas.length > VISIBLES && (
            <button
              type="button"
              onClick={() => {
                setVerTodas((v) => !v);
                setBusqueda("");
              }}
              className="px-2.5 pt-2 text-xs text-eco-muted transition-colors hover:text-eco-gold"
            >
              {verTodas ? "Ver menos" : `Ver todas (${ordenadas.length})`}
            </button>
          )}
        </div>
      )}
    </section>
  );
}

/**
 * variante "fijo": columna lateral de escritorio.
 * variante "cajon": contenido del cajón de filtros en móvil.
 */
export function FiltersSidebar({
  variante = "fijo",
  searchQuery,
  setSearchQuery,
  grupos,
  conteos,
  novedades,
  onClearAll,
  hayFiltros,
}) {
  const { gender, category, family, brand } = grupos;

  const contenido = (
    <>
      {/* Búsqueda dentro del panel, como en la referencia */}
      <div className="relative mb-5">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-eco-muted" />
        <input
          type="text"
          placeholder="Nombre o inspiración"
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
          aria-label="Buscar esencias por nombre o inspiración"
          className="w-full rounded-xl border border-eco-line bg-white/[0.02] py-2.5 pl-9 pr-8 text-sm text-eco-fg placeholder:text-eco-muted focus:border-eco-gold/60 focus:outline-none"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery("")}
            aria-label="Limpiar búsqueda"
            className="absolute right-2 top-1/2 flex h-6 w-6 -translate-y-1/2 rounded-full items-center justify-center text-eco-muted transition-colors hover:text-eco-fg"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      <Grupo
        titulo="Colección"
        opciones={category.opciones}
        conteos={conteos.category}
        seleccion={category.seleccion}
        onChange={category.onChange}
        extra={
          <Fila
            etiqueta="Novedades"
            conteo={novedades}
            activa={category.seleccion.includes("Novedades")}
            onClick={() => category.onChange(alternar(category.seleccion, "Novedades"))}
          />
        }
      />
      <Grupo
        titulo="Género"
        opciones={gender.opciones}
        conteos={conteos.gender}
        seleccion={gender.seleccion}
        onChange={gender.onChange}
      />
      <Grupo
        titulo="Familia olfativa"
        opciones={family.opciones}
        conteos={conteos.family}
        seleccion={family.seleccion}
        onChange={family.onChange}
        largo
      />
      <Grupo
        titulo="Inspiración"
        opciones={brand.opciones}
        conteos={conteos.brand}
        seleccion={brand.seleccion}
        onChange={brand.onChange}
        largo
      />

      {hayFiltros && (
        <button
          type="button"
          onClick={onClearAll}
          className="mt-2 flex items-center gap-2 px-2.5 text-xs text-eco-muted transition-colors hover:text-eco-fg"
        >
          <X className="h-3 w-3" />
          Limpiar filtros
        </button>
      )}
    </>
  );

  if (variante === "cajon") return <div className="text-left">{contenido}</div>;

  return (
    <aside
      aria-label="Filtros del catálogo"
      className="sticky top-14 hidden h-[calc(100svh-3.5rem)] w-72 shrink-0 self-start flex-col border-r border-eco-line text-left lg:flex"
    >
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-6 scrollbar-thin">
        {contenido}
      </div>

      {/* Tarjeta inferior, como el bloque de almacenamiento del video */}
      <div className="m-3 rounded-xl border border-eco-line bg-white/[0.02] p-4">
        <p className="eco-meta text-eco-gold">Asesoría</p>
        <p className="mt-2 text-sm leading-snug text-eco-fg/85">
          ¿Necesitas una referencia específica?
        </p>
        <a
          href={whatsappLink(advisorMessage())}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex items-center gap-1.5 text-xs text-eco-muted transition-colors hover:text-eco-gold"
        >
          Consultar con un asesor
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </aside>
  );
}
