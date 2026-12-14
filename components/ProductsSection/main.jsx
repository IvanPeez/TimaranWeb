import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { BlockHead, Reveal } from "../Eco/Eco";

import esenciasImage from "../../resources/optimized/esencias.webp";
import envasesImage from "../../resources/optimized/envases.webp";

const PUERTAS = [
  {
    to: "/esencias",
    num: "01",
    titulo: "Esencias",
    categoria: "Catálogo de fragancias",
    texto: "Fragancias de autor para perfumes, cosmética y aromatización.",
    imagen: esenciasImage,
  },
  {
    to: "/envases",
    num: "02",
    titulo: "Insumos",
    categoria: "Envases y producción",
    texto: "Envases, alcohol, fijadores, válvulas y maquinaria de precisión.",
    imagen: envasesImage,
  },
];

const CardsSection = () => {
  return (
    <section id="products" className="bg-ink">
      <div className="eco-container">
        <div className="eco-block !border-t-0">
          <BlockHead
            num="01"
            label="Nuestros productos"
            title="Calidad y exclusividad garantizadas"
          />

          <div>
            <Reveal as="p" className="eco-lead max-w-[34em] text-eco-fg/90">
              Esencias premium, alcohol de alta pureza, bases y cremas, envases
              elegantes y maquinaria de precisión. Todo lo que tu línea de
              perfumería necesita, en un solo proveedor.
            </Reveal>

            {/* Las dos puertas del catálogo, como las tarjetas de líneas de Ecosistema */}
            <ul className="mt-16 grid gap-x-6 gap-y-14 sm:grid-cols-2">
              {PUERTAS.map((puerta, index) => (
                <Reveal as="li" key={puerta.to} delay={index * 0.12}>
                  <Link to={puerta.to} className="eco-zoom group grid grid-cols-[auto_1fr] gap-x-4 gap-y-2">
                    <div className="col-span-2 mb-3 aspect-[4/3] overflow-hidden bg-eco-bg2">
                      <img
                        src={puerta.imagen}
                        alt={puerta.titulo}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <span className="eco-meta row-span-2 pt-1 tabular-nums text-eco-gold">
                      {puerta.num}
                    </span>
                    <span className="eco-h3 flex items-center justify-between gap-4 font-light text-eco-fg">
                      {puerta.titulo}
                      <ArrowUpRight
                        className="h-5 w-5 flex-none text-eco-gold transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                    <span className="eco-meta text-eco-muted">{puerta.categoria}</span>
                    <span className="col-start-2 mt-2 text-sm leading-relaxed text-eco-muted">
                      {puerta.texto}
                    </span>
                  </Link>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CardsSection;
