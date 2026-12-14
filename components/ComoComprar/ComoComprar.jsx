import React from "react";
import { FaWhatsapp } from "react-icons/fa";
import { landingMessage, whatsappLink } from "../../utils/contacto";
import { BlockHead, EcoCta, GoldRule, Odometer, Reveal } from "../Eco/Eco";

// Cifras redondeadas a la baja a propósito: así no hay que tocar la landing
// cada vez que crece el catálogo, y evitamos importar esenciasBack.js (497 KB)
// en la página de inicio.
const EVIDENCIA = [
  { dato: "+860", texto: "esencias en catálogo" },
  { dato: "30", texto: "novedades recientes" },
  { dato: "120 g", texto: "pedido mínimo por referencia" },
  { dato: "6", texto: "países atendidos" },
];

const PASOS = [
  {
    n: "01",
    titulo: "Elige tus esencias",
    texto:
      "Explora el catálogo, filtra por familia olfativa o género y arma tu selección. No necesitas registrarte.",
  },
  {
    n: "02",
    titulo: "Recibe tu cotización",
    texto:
      "Envía tu lista por WhatsApp y un asesor te responderá con precios por gramo, presentaciones y disponibilidad.",
  },
  {
    n: "03",
    titulo: "Recibe tu pedido",
    texto:
      "Despachamos a toda Colombia. El pedido mínimo es de 120 gramos por referencia.",
  },
];

const ComoComprar = () => {
  return (
    <section className="bg-ink">
      <div className="eco-container">
        {/* Cifras, como las de Ecosistema: número fino y dorado sobre una línea */}
        <dl className="grid grid-cols-1 gap-x-6 gap-y-12 pb-24 text-left sm:grid-cols-2 lg:grid-cols-4">
          {EVIDENCIA.map((item, index) => (
            <Reveal
              key={item.texto}
              delay={index * 0.08}
              className="flex flex-col-reverse gap-3 border-t border-eco-line pt-4 [container-type:inline-size]"
            >
              <dt className="eco-meta text-eco-muted">{item.texto}</dt>
              <dd className="eco-figure" style={{ fontSize: "min(var(--fs-num), 26cqi)" }}>
                <Odometer value={item.dato} />
              </dd>
            </Reveal>
          ))}
        </dl>

        <div className="eco-block">
          <BlockHead
            num="02"
            label="Proceso de compra"
            title="Cómo comprar"
            note="Los precios no se publican porque el valor por gramo depende del volumen de cada pedido. Cada cotización se prepara según tus cantidades."
          />

          <div>
            <ol className="border-t border-eco-line">
              {PASOS.map((paso, index) => (
                <Reveal
                  as="li"
                  key={paso.n}
                  delay={index * 0.08}
                  className="grid grid-cols-[3rem_1fr] items-baseline gap-x-4 border-b border-eco-line py-6 sm:grid-cols-[5rem_1fr_1.4fr] sm:gap-x-6"
                >
                  <span className="eco-meta tabular-nums text-eco-gold">{paso.n}</span>
                  <h3 className="eco-h3 font-light text-eco-fg">{paso.titulo}</h3>
                  <p className="col-start-2 mt-2 text-sm leading-relaxed text-eco-muted sm:col-start-3 sm:mt-0 sm:text-base">
                    {paso.texto}
                  </p>
                </Reveal>
              ))}
            </ol>

            <Reveal className="mt-12 grid justify-items-start gap-5">
              <GoldRule inView className="w-full max-w-sm" />
              <div className="flex flex-col gap-3 sm:flex-row">
                <EcoCta to="/esencias" variant="solid" size="lg">
                  Empezar por el catálogo
                </EcoCta>
                <EcoCta
                  href={whatsappLink(
                    landingMessage(
                      "Solicito una cotización de esencias e insumos para perfumería."
                    )
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="line"
                  size="lg"
                  icon={FaWhatsapp}
                >
                  Pedir cotización
                </EcoCta>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ComoComprar;
