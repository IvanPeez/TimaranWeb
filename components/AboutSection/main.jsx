import React from "react";
import CardsFounders from "../CardsFounders/main";
import { Reveal } from "../Eco/Eco";

const AboutUsSection = () => {
  return (
    <section className="bg-ink">
      <div className="eco-container flex items-end justify-between gap-6 border-t border-eco-line pb-10 pt-16 text-left">
        <Reveal as="h2" className="eco-h2 text-eco-fg">
          Nuestros fundadores
        </Reveal>
        <Reveal as="p" delay={0.08} className="eco-meta hidden text-eco-muted sm:block">
          Consume más esencia
        </Reveal>
      </div>
      <CardsFounders />
    </section>
  );
};

export default AboutUsSection;
