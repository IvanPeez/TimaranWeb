import React, { useRef } from "react";
import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import SectionContent from "../SectionContent/SectionContent";
import ProductCard from "../ProductCard";
import { landingMessage, whatsappLink } from "../../utils/contacto";
import { EcoCta, GoldRule, Reveal, usePinnedCover } from "../Eco/Eco";
import Kit1Image from "../../resources/optimized/kit-1.webp";
import Kit2Image from "../../resources/optimized/kit-2.webp";
import Kit3Image from "../../resources/optimized/kit-3.webp";
import Kit4Image from "../../resources/optimized/kit-4.webp";

import kitsImage from "../../resources/optimized/kits.webp";

const KitsSection = () => {
  const products = [
    {
      id: 1,
      name: "Kit Esencial",
      imageFull: Kit1Image,
      description: "Los insumos esenciales para iniciar en la perfumería.",
      fullDescription: `5L de alcohol extra neutro 96%.
          500gr de Fijador.
          12 Esencias por 120gr C/U.
          144 envases Trinity 30ml.
          1 Gramera.
          48 Tiras de Stickers (4 tiras por cada referencia).
          13 Válvulas dosificadoras.`,
    },
    {
      id: 2,
      name: "Kit Avanzado",
      imageFull: Kit2Image,
      description: "Más insumos para expandir tu emprendimiento.",
      fullDescription: `5L de alcohol extra neutro 96%.
            500gr de Fijador.
            20 Esencias por 120gr C/U.
            120 envases cilindro Tpte. de 1onz.
            120 envases Bala color mix de 1onz.
            1 Gramera.
            80 Tiras de Stickers (4 tiras por cada referencia).
            21 Válvulas dosificadoras.`,
    },
    {
      id: 3,
      name: "Kit Profesional",
      imageFull: Kit3Image,
      description: "Un surtido amplio para tu negocio.",
      fullDescription: `10L de alcohol extra neutro.
          1Kg de Fijador.
          25 Esencias por 120gr C/U.
          360 envases cilindro de 1onz + Maleta de 20 puestos.
          1 Gramera.
          63 - Unidades Rollon 7ml + maleta de 60 puestos.
          100 Tiras de Stickers (4 tiras por cada referencia).
          26 Válvulas dosificadoras.`,
    },
    {
      id: 4,
      name: "Kit Empresarial",
      imageFull: Kit4Image,
      description: "La opción más completa para maximizar tu producción.",
      fullDescription: `10L de alcohol extra neutro.
            1Kg de Fijador.
            40 Esencias por 120gr C/U.
            180 envases cilindro color de 1onz + Maleta de 20 puestos 1onz.
            120 envases Bala 2onz + Maleta de 20 puestos 2onz.
            50 unidades - Cajas cilindro 1onz.
            130 unidades - Fundas cilindro 1onz.
            120 unidades - Fundas cilindro 2onz.
            1 Gramera.
            2 paquetes de probadores X 200 unds C/U
            160 Tiras de Stickers (4 tiras por cada referencia).
            41 Válvulas dosificadoras.`,
    },
  ];

  const portadaRef = useRef(null);
  const { mediaY, mediaScale, veil, contentOpacity } = usePinnedCover(portadaRef);

  return (
    <SectionContent className="bg-ink">
      {/* Portada de capítulo, como en Ecosistema: imagen a sangre, velo y
          título grande abajo a la izquierda. */}
      <div ref={portadaRef} className="relative isolate min-h-[85svh] overflow-hidden">
        <motion.img
          src={kitsImage}
          alt=""
          loading="lazy"
          decoding="async"
          style={{ y: mediaY, scale: mediaScale }}
          className="absolute inset-0 h-full w-full object-cover will-change-transform"
        />
        <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1] bg-ink" style={{ opacity: veil }} />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, var(--color-bg) 0%, var(--veil) 35%, transparent 70%), linear-gradient(to bottom, var(--veil) 0%, transparent 25%)",
          }}
        />

        <motion.div style={{ opacity: contentOpacity }} className="eco-container relative z-10 flex min-h-[85svh] flex-col justify-end pb-16 text-left">
          <Reveal as="p" className="eco-meta text-eco-gold">
            03 <span className="text-eco-muted">—</span> Para nuevos emprendimientos
          </Reveal>
          <Reveal as="h2" delay={0.08} className="eco-h1 mt-4 max-w-[12ch] text-eco-fg">
            Kits de emprendimiento
          </Reveal>
          <GoldRule inView delay={0.2} className="mt-8 w-full" />
          <div className="mt-6 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <Reveal as="p" delay={0.16} className="eco-body max-w-[46ch] text-eco-fg/90">
              Todo lo necesario para producir desde el primer día: esencias,
              alcohol, fijador, envases y herramientas.
            </Reveal>

            <Reveal delay={0.24} className="flex flex-col gap-3 sm:flex-row">
              <EcoCta
                href={whatsappLink(
                  landingMessage(
                    "Solicito información sobre los kits de emprendimiento para iniciar mi línea de perfumería."
                  )
                )}
                target="_blank"
                rel="noopener noreferrer"
                variant="solid"
                size="lg"
                icon={FaWhatsapp}
              >
                Solicitar asesoría
              </EcoCta>
              <EcoCta to="/esencias" variant="line" size="lg">
                Ver esencias
              </EcoCta>
            </Reveal>
          </div>
        </motion.div>
      </div>

      {/* Los 4 kits con su contenido real */}
      <div className="eco-container pb-24 pt-12">
        <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product, index) => (
            <ProductCard
              key={product.id}
              index={index}
              name={product.name}
              imageFull={product.imageFull}
              description={product.description}
              fullDescription={product.fullDescription}
            />
          ))}
        </div>
      </div>
    </SectionContent>
  );
};

export default KitsSection;
