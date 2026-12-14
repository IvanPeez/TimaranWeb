import React, { useState, useMemo, useEffect, useRef, useCallback } from "react";
import {
  ChevronDown,
  ListFilter,
  Search,
  X,
  Headphones,
  Package,
  ShieldCheck,
  Sparkles,
  Truck,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

import logoNav from "../../resources/SVG/logoNav.svg";
import CatalogHeader from "../../components/CatalogHeader/CatalogHeader";
import { EcoCta, GoldRule, MaskLine, Odometer, Reveal } from "../../components/Eco/Eco";
import { perfumes } from "../../src/services/esenciasBack";
import { FiltersSidebar } from "./componentesCatalogo/FiltersSidebar";
import { PerfumeModal } from "./componentesCatalogo/PerfumeModal";
import { PerfumeCard } from "./componentesCatalogo/PerfumeCard";
import { QuoteTray } from "./componentesCatalogo/QuoteTray";
import { useSelection } from "./componentesCatalogo/useSelection";
import {
  advisorMessage,
  DISCLAIMER,
  esNovedad,
  porMasReciente,
  SORT_OPTIONS,
  WHATSAPP_DISPLAY,
  whatsappLink,
} from "./componentesCatalogo/catalogUtils";

const PAGE_SIZE = 40;

import HERO_IMAGE from "../../resources/optimized/esencias.webp";

const BENEFICIOS = [
  { icon: ShieldCheck, title: "Calidad constante", text: "Alta concentración y fijación prolongada en cada lote." },
  { icon: Package, title: "Desde 120 gramos", text: "Pedido mínimo por referencia, con mejor precio por gramo a mayor volumen." },
  { icon: Truck, title: "Envíos nacionales", text: "Despacho a toda Colombia con embalaje protegido." },
  { icon: Headphones, title: "Asesoría técnica", text: "Acompañamiento en la selección de referencias según tu mercado." },
];

const getOpciones = (field) =>
  Array.from(new Set(perfumes.map((perfume) => perfume[field]))).filter(Boolean);

function CatalogoEsenciasView() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGender, setSelectedGender] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState([]);
  const [selectedFamily, setSelectedFamily] = useState([]);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [selectedPerfume, setSelectedPerfume] = useState(null);
  const [sortBy, setSortBy] = useState("destacados");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [filtrosMovilAbiertos, setFiltrosMovilAbiertos] = useState(false);

  const selection = useSelection();
  const sentinelRef = useRef(null);
  const catalogRef = useRef(null);

  const scrollToCatalog = () =>
    catalogRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });

  const opcionesCategory = useMemo(() => getOpciones("category").sort(), []);
  const opcionesBrand = useMemo(() => getOpciones("brand").sort(), []);
  const opcionesGender = useMemo(() => getOpciones("gender"), []);
  const opcionesFamily = useMemo(
    () => getOpciones("family").filter((family) => family !== "Desconocido").sort(),
    []
  );

  // Posición de cada esencia en el catálogo: sirve para desempatar el orden
  // "más reciente" cuando varias comparten fecha.
  const ordenDeAlta = useMemo(
    () => new Map(perfumes.map((perfume, indice) => [perfume.id, indice])),
    []
  );
  const masReciente = useMemo(() => porMasReciente(ordenDeAlta), [ordenDeAlta]);

  const totals = useMemo(
    () => ({
      total: perfumes.length,
      novedades: perfumes.filter((perfume) => esNovedad(perfume)).length,
    }),
    []
  );

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // ¿La esencia pasa los filtros? `excluir` ignora un grupo: así se calcula
  // cuántas esencias quedarían al marcar cada opción de ese grupo.
  const pasaFiltros = useMemo(() => {
    const searchPattern = searchQuery
      .split(/\s+/)
      .filter((word) => word.length > 0)
      .map((word) => `(?=.*${word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`)
      .join("");
    const regex = searchQuery ? new RegExp(searchPattern, "i") : null;
    const realCategories = selectedCategory.filter((c) => c !== "Novedades");
    const soloNovedades = selectedCategory.includes("Novedades");

    return (perfume, excluir) =>
      (!regex ||
        regex.test(perfume.newName) ||
        regex.test(perfume.brand) ||
        regex.test(perfume.name)) &&
      (excluir === "gender" || selectedGender.length === 0 || selectedGender.includes(perfume.gender)) &&
      (excluir === "category" || realCategories.length === 0 || realCategories.includes(perfume.category)) &&
      (excluir === "category" || !soloNovedades || esNovedad(perfume)) &&
      (excluir === "family" || selectedFamily.length === 0 || selectedFamily.includes(perfume.family)) &&
      (excluir === "brand" || selectedBrands.length === 0 || selectedBrands.includes(perfume.brand));
  }, [searchQuery, selectedGender, selectedCategory, selectedFamily, selectedBrands]);

  // Conteo de cada opción con los demás filtros aplicados (como en el sidebar
  // de referencia: el número dice cuántas esencias verías al marcarla).
  const conteos = useMemo(() => {
    const contar = (campo) => {
      const mapa = new Map();
      perfumes.forEach((perfume) => {
        if (pasaFiltros(perfume, campo)) mapa.set(perfume[campo], (mapa.get(perfume[campo]) ?? 0) + 1);
      });
      return mapa;
    };
    return {
      gender: contar("gender"),
      category: contar("category"),
      family: contar("family"),
      brand: contar("brand"),
      novedades: perfumes.filter((p) => esNovedad(p) && pasaFiltros(p, "category")).length,
    };
  }, [pasaFiltros]);

  const filteredPerfumes = useMemo(() => {
    const result = perfumes.filter((perfume) => pasaFiltros(perfume, null));

    const byName = (a, b) => a.newName.localeCompare(b.newName, "es");

    // Con el filtro de Novedades activo se muestran siempre de la más nueva a
    // la más vieja, sin que el usuario tenga que cambiar el orden a mano.
    if (selectedCategory.includes("Novedades") && sortBy === "destacados") {
      return result.sort(masReciente);
    }

    switch (sortBy) {
      case "recientes":
        return result.sort(masReciente);
      case "az":
        return result.sort(byName);
      case "za":
        return result.sort((a, b) => byName(b, a));
      case "marca":
        return result.sort(
          (a, b) => a.brand.localeCompare(b.brand, "es") || byName(a, b)
        );
      default:
        return result;
    }
  }, [pasaFiltros, selectedCategory, sortBy, masReciente]);

  const activeFilters = [
    ...selectedCategory.map((value) => ({ value, set: setSelectedCategory, list: selectedCategory })),
    ...selectedGender.map((value) => ({ value, set: setSelectedGender, list: selectedGender })),
    ...selectedFamily.map((value) => ({ value, set: setSelectedFamily, list: selectedFamily })),
    ...selectedBrands.map((value) => ({ value, set: setSelectedBrands, list: selectedBrands })),
  ];
  const hayFiltros = activeFilters.length > 0 || searchQuery.length > 0;

  const clearAllFilters = () => {
    setSelectedGender([]);
    setSelectedCategory([]);
    setSelectedFamily([]);
    setSelectedBrands([]);
    setSearchQuery("");
  };

  const grupos = {
    gender: { opciones: opcionesGender, seleccion: selectedGender, onChange: setSelectedGender },
    category: { opciones: opcionesCategory, seleccion: selectedCategory, onChange: setSelectedCategory },
    family: { opciones: opcionesFamily, seleccion: selectedFamily, onChange: setSelectedFamily },
    brand: { opciones: opcionesBrand, seleccion: selectedBrands, onChange: setSelectedBrands },
  };

  const sidebarProps = {
    searchQuery,
    setSearchQuery,
    grupos,
    conteos,
    novedades: conteos.novedades,
    onClearAll: clearAllFilters,
    hayFiltros,
  };

  // Clave de la grilla: cambia con los filtros para que las tarjetas vuelvan
  // a entrar escalonadas, como en la referencia de listado.
  const claveGrilla = [
    searchQuery,
    sortBy,
    ...selectedCategory,
    ...selectedGender,
    ...selectedFamily,
    ...selectedBrands,
  ].join("|");

  // Reinicia la paginación cada vez que cambian los filtros
  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [filteredPerfumes]);

  const visiblePerfumes = useMemo(
    () => filteredPerfumes.slice(0, visibleCount),
    [filteredPerfumes, visibleCount]
  );

  const hasMore = visibleCount < filteredPerfumes.length;

  const loadMore = useCallback(
    () => setVisibleCount((prev) => prev + PAGE_SIZE),
    []
  );

  // Carga automática al llegar al final de la grilla
  useEffect(() => {
    const node = sentinelRef.current;
    if (!node || !hasMore) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) loadMore();
      },
      { rootMargin: "600px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [hasMore, loadMore]);

  return (
    <div className="min-h-screen bg-ink text-left">
      <div className="eco-grain" aria-hidden="true" />
      {/* Barra superior: la misma de envases y PDF */}
      <CatalogHeader titulo="Catálogo de esencias" />

      {/* Portada, con la composición de Ecosistema */}
      <section className="relative isolate overflow-hidden border-b border-eco-line">
        <img
          src={HERO_IMAGE}
          fetchpriority="high"
          decoding="async"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, var(--color-bg) 0%, var(--veil) 45%, transparent 100%), linear-gradient(to bottom, var(--veil) 0%, transparent 30%)",
          }}
        />

        <div className="eco-container relative pb-16 pt-20 sm:pt-28">
          <Reveal as="p" className="eco-meta text-eco-gold">
            Distribuciones Timaran <span className="text-eco-muted">—</span> Catálogo
          </Reveal>
          <h1 className="eco-h1 mt-5 max-w-[14ch] text-eco-fg">
            <MaskLine delay={0.1}>Esencias para</MaskLine>
            <MaskLine delay={0.22}>perfumería fina</MaskLine>
          </h1>
          <GoldRule delay={0.5} className="mt-8 w-full" />

          <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <Reveal as="p" delay={0.3} className="eco-body max-w-[46ch] text-eco-fg/90">
                {totals.total} esencias inspiradas en fragancias de referencia
                internacional, con alta concentración y fijación prolongada.
                Asesoría técnica para el desarrollo de tu línea de perfumería.
              </Reveal>
              <Reveal delay={0.4} className="mt-8">
                <EcoCta onClick={scrollToCatalog} variant="solid" size="lg">
                  Explorar el catálogo
                </EcoCta>
              </Reveal>
            </div>

            <dl className="grid grid-cols-3 gap-x-6 lg:min-w-[26rem]">
              {[
                { value: String(totals.total), label: "Esencias" },
                { value: String(totals.novedades), label: "Novedades" },
                { value: "120 g", label: "Pedido mínimo" },
              ].map((item) => (
                <div key={item.label} className="flex flex-col-reverse gap-2 border-t border-eco-line pt-3">
                  <dt className="eco-meta text-eco-muted">{item.label}</dt>
                  <dd className="text-4xl font-extralight tracking-[-0.03em] text-eco-gold sm:text-5xl">
                    <Odometer value={item.value} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Beneficios */}
      <section className="border-b border-eco-line">
        <ul className="eco-container grid grid-cols-1 gap-x-6 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFICIOS.map(({ icon: Icon, title, text }, index) => (
            <Reveal
              as="li"
              key={title}
              delay={index * 0.08}
              className="grid grid-cols-[2.5rem_1fr] gap-x-3 border-b border-eco-line py-8 last:border-b-0 sm:border-b-0"
            >
              <span className="eco-meta pt-0.5 tabular-nums text-eco-gold">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="flex items-center gap-2 text-lg font-light text-eco-fg">
                  <Icon className="h-4 w-4 text-eco-gold" aria-hidden="true" />
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-eco-muted">{text}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* Catálogo: sidebar de filtros + resultados */}
      <div ref={catalogRef} className="flex scroll-mt-14 items-start">
        <FiltersSidebar {...sidebarProps} />

        <section className="min-w-0 flex-1">
          {/* Barra de resultados */}
          <div className="sticky top-14 z-30 border-b border-eco-line bg-ink/90 backdrop-blur-xl">
            <div className="flex items-center gap-3 px-4 py-3 sm:px-6">
              <div className="min-w-0 flex-1">
                <h2 className="text-lg font-light text-eco-fg sm:text-xl">
                  Esencias{" "}
                  <span className="text-eco-muted tabular-nums">({filteredPerfumes.length})</span>
                </h2>
              </div>

              <label className="relative hidden sm:block">
                <span className="sr-only">Ordenar catálogo</span>
                <select
                  value={sortBy}
                  onChange={(event) => setSortBy(event.target.value)}
                  className="cursor-pointer appearance-none rounded-lg border border-eco-line bg-transparent py-2 pl-3 pr-8 text-xs text-eco-fg/80 transition-colors hover:border-eco-fg/40 focus:border-eco-gold/60 focus:outline-none"
                >
                  {SORT_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value} className="bg-eco-bg2 text-eco-fg">
                      {option.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-eco-muted" />
              </label>

              <button
                type="button"
                onClick={() => setFiltrosMovilAbiertos(true)}
                className="flex items-center gap-2 rounded-lg border border-eco-line px-3 py-2 text-xs text-eco-fg/85 lg:hidden"
              >
                <ListFilter className="h-3.5 w-3.5" />
                Filtros
                {activeFilters.length > 0 && (
                  <span className="tabular-nums text-eco-gold">{activeFilters.length}</span>
                )}
              </button>
            </div>

            {/* Búsqueda en móvil (en escritorio vive en el sidebar) */}
            <div className="px-4 pb-3 sm:px-6 lg:hidden">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-eco-muted" />
                <input
                  type="text"
                  placeholder="Nombre o inspiración"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  aria-label="Buscar esencias por nombre o inspiración"
                  className="w-full rounded-xl border border-eco-line bg-white/[0.02] py-2.5 pl-9 pr-3 text-sm text-eco-fg placeholder:text-eco-muted focus:border-eco-gold/60 focus:outline-none"
                />
              </div>
            </div>

            {activeFilters.length > 0 && (
              <div className="flex items-center gap-2 overflow-x-auto px-4 pb-3 scrollbar-none sm:px-6">
                {activeFilters.map((filtro) => (
                  <button
                    key={filtro.value}
                    type="button"
                    onClick={() => filtro.set(filtro.list.filter((v) => v !== filtro.value))}
                    className="flex shrink-0 items-center gap-1.5 rounded-full border border-eco-gold/30 py-1 pl-2.5 pr-2 text-xs text-eco-gold transition-colors hover:border-eco-gold/60"
                  >
                    {filtro.value}
                    <X className="h-3 w-3" />
                  </button>
                ))}
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="shrink-0 px-2 text-xs text-eco-muted transition-colors hover:text-eco-fg"
                >
                  Limpiar todo
                </button>
              </div>
            )}
          </div>

          <div className="px-4 py-8 sm:px-6">
        {filteredPerfumes.length > 0 ? (
          <>
            <div
              key={claveGrilla}
              className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5"
            >
              {visiblePerfumes.map((perfume, index) => (
                <PerfumeCard
                  key={perfume.id}
                  perfume={perfume}
                  index={index % PAGE_SIZE}
                  isSelected={selection.ids.has(perfume.id)}
                  onToggleSelect={() => selection.toggle(perfume)}
                  onOpen={() => setSelectedPerfume(perfume)}
                />
              ))}
            </div>

            <div ref={sentinelRef} className="h-px w-full" />

            {hasMore && (
              <div className="mt-14 flex flex-col items-center gap-4">
                <p className="eco-meta text-eco-muted">
                  Mostrando {visiblePerfumes.length} de {filteredPerfumes.length}
                </p>
                <EcoCta onClick={loadMore} variant="line" arrow={false}>
                  Cargar más esencias
                </EcoCta>
              </div>
            )}
          </>
        ) : (
          <div className="flex flex-col items-center gap-4 py-24 text-center">
            <Sparkles className="h-6 w-6 text-eco-gold/70" aria-hidden="true" />
            <p className="eco-h3 font-light text-eco-fg">
              No hay resultados para esta búsqueda
            </p>
            <p className="max-w-sm text-sm text-eco-muted">
              Revisa el nombre o ajusta los filtros. Si necesitas una referencia
              específica, un asesor puede confirmarte su disponibilidad.
            </p>
            <EcoCta
              href={whatsappLink(advisorMessage())}
              target="_blank"
              rel="noopener noreferrer"
              variant="solid"
              icon={FaWhatsapp}
              className="mt-2"
            >
              Consultar con un asesor
            </EcoCta>
          </div>
        )}
          </div>
        </section>
      </div>

      {/* Filtros en móvil: cajón con el mismo contenido del sidebar */}
      {filtrosMovilAbiertos && (
        <div className="fixed inset-0 z-[65] lg:hidden" role="dialog" aria-modal="true" aria-label="Filtros">
          <div className="absolute inset-0 bg-black/75" onClick={() => setFiltrosMovilAbiertos(false)} />
          <div className="absolute inset-y-0 left-0 flex w-[22rem] max-w-[88vw] flex-col rounded-r-2xl border-r border-eco-line bg-ink animate-fade-up">
            <div className="flex items-center justify-between border-b border-eco-line px-4 py-3">
              <p className="eco-meta text-eco-fg">Filtros</p>
              <button
                type="button"
                onClick={() => setFiltrosMovilAbiertos(false)}
                aria-label="Cerrar filtros"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-eco-line text-eco-fg/80"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-5">
              <label className="mb-5 block sm:hidden">
                <span className="eco-meta mb-2 block px-2.5 text-eco-muted">Ordenar por</span>
                <select
                  value={sortBy}
                  onChange={(event) => setSortBy(event.target.value)}
                  className="w-full rounded-lg border border-eco-line bg-transparent px-3 py-2 text-sm text-eco-fg"
                >
                  {SORT_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value} className="bg-eco-bg2">
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>
              <FiltersSidebar variante="cajon" {...sidebarProps} />
            </div>
            <div className="border-t border-eco-line p-4">
              <EcoCta variant="solid" arrow={false} className="w-full" onClick={() => setFiltrosMovilAbiertos(false)}>
                Ver {filteredPerfumes.length} esencias
              </EcoCta>
            </div>
          </div>
        </div>
      )}

      {/* Cierre: solicitud de cotización */}
      <section className="border-t border-eco-line">
        <div className="eco-container grid gap-10 py-24 lg:grid-cols-[4fr_8fr]">
          <div>
            <Reveal as="p" className="eco-meta text-eco-gold">
              Cotización
            </Reveal>
            <Reveal as="h2" delay={0.08} className="eco-h2 mt-5 text-eco-fg">
              Solicita tu cotización
            </Reveal>
          </div>

          <div className="grid justify-items-start gap-6">
            <Reveal as="p" className="eco-lead max-w-[34em] text-eco-fg/90">
              Agrega las referencias a tu selección y envíala por WhatsApp. Un
              asesor te responderá con precios por gramo, presentaciones
              disponibles y tiempos de entrega.
            </Reveal>
            <GoldRule inView className="w-full max-w-sm" />
            <Reveal delay={0.1} className="flex flex-col gap-3 sm:flex-row">
              <EcoCta
                href={whatsappLink(advisorMessage())}
                target="_blank"
                rel="noopener noreferrer"
                variant="solid"
                size="lg"
                icon={FaWhatsapp}
              >
                Cotizar por WhatsApp
              </EcoCta>
              <EcoCta to="/envases" variant="line" size="lg">
                Ver envases e insumos
              </EcoCta>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Pie */}
      <footer className="border-t border-eco-line">
        <div className="eco-container flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
          <div>
            <img src={logoNav} alt="Distribuciones Timarán" className="h-8 w-auto" />
            <p className="mt-4 text-xs text-eco-muted">
              distribucionestimaran7@gmail.com · {WHATSAPP_DISPLAY}
            </p>
          </div>
          <p className="max-w-2xl text-xs leading-relaxed text-eco-muted">{DISCLAIMER}</p>
        </div>
      </footer>

      {/* Espacio para que la bandeja no tape el contenido */}
      {selection.items.length > 0 && <div className="h-24" />}

      <QuoteTray
        items={selection.items}
        onRemove={selection.remove}
        onClear={selection.clear}
      />

      <PerfumeModal
        perfume={selectedPerfume}
        onClose={() => setSelectedPerfume(null)}
        isSelected={
          selectedPerfume ? selection.ids.has(selectedPerfume.id) : false
        }
        onToggleSelect={() =>
          selectedPerfume && selection.toggle(selectedPerfume)
        }
      />
    </div>
  );
}

export default CatalogoEsenciasView;
