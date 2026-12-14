import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import SectionContent from "../SectionContent/SectionContent";
import { BlockHead, Reveal } from "../Eco/Eco";

import nosotrosImage from "../../resources/optimized/nosotros.webp";

const AboutUs = () => {
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start end", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1.25, 1]);

  return (
    <SectionContent ref={targetRef} className="bg-ink">
      <div className="eco-container">
        <div className="eco-block">
          <BlockHead
            num="05"
            label="Sobre nosotros"
            title="La excelencia no es una opción, es nuestra esencia"
          />

          <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-end">
            <div>
              <Reveal as="p" className="eco-lead text-eco-fg/90">
                Distribuimos insumos para perfumería fina desde Cali, Colombia.
              </Reveal>
              <Reveal as="p" delay={0.08} className="eco-body mt-5 max-w-[34em] text-eco-muted">
                Abastecemos a perfumerías de todo el país y llegamos también a
                Chile, Ecuador, Venezuela, Puerto Rico y Costa Rica.
              </Reveal>
            </div>

            <div className="relative aspect-[4/5] w-full overflow-hidden bg-eco-bg2 lg:aspect-[4/3]">
              <motion.img
                src={nosotrosImage}
                alt="Perfumería"
                loading="lazy"
                decoding="async"
                style={{ scale }}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </SectionContent>
  );
};

export default AboutUs;
