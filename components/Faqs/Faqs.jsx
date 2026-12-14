import React, { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { landingMessage, whatsappLink } from "../../utils/contacto";
import { BlockHead, EcoCta, Reveal } from "../Eco/Eco";

// Contenido tomado de la sección "Preguntas frecuentes" de
// https://distribucionestimaran.odoo.com/ para que ambos sitios digan lo mismo.
export const PREGUNTAS = [
  {
    pregunta: "¿Las esencias ya vienen listas para hacer perfumes?",
    respuesta:
      "Nuestras esencias son fragancias inspiradas en perfumes reconocidos. Para crear un perfume terminado deben diluirse en alcohol siguiendo la proporción adecuada.",
  },
  {
    pregunta: "¿También venden los insumos para preparar perfumes?",
    respuesta:
      "Sí. Además de esencias, contamos con alcohol, fijadores, envases, atomizadores y otros insumos necesarios para crear perfumes listos para la venta.",
  },
  {
    pregunta: "¿Puedo comprar si apenas estoy empezando?",
    respuesta:
      "Sí. Muchos de nuestros clientes están iniciando su propia perfumería. Contamos con kits y asesoría básica para ayudarte a dar tus primeros pasos.",
  },
  {
    pregunta: "¿Las fragancias son similares a perfumes de marca?",
    respuesta:
      "Nuestro catálogo está compuesto por esencias inspiradas en fragancias reconocidas, desarrolladas para ofrecer perfiles olfativos similares y una excelente calidad.",
  },
  {
    pregunta: "¿Realizan envíos a todo el país?",
    respuesta:
      "Sí. Realizamos envíos a nivel nacional para que puedas recibir nuestros productos sin importar en qué ciudad te encuentres.",
  },
];

// Datos estructurados para que las preguntas puedan salir en Google.
const structuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: PREGUNTAS.map(({ pregunta, respuesta }) => ({
    "@type": "Question",
    name: pregunta,
    acceptedAnswer: { "@type": "Answer", text: respuesta },
  })),
};

const Faqs = () => {
  const [abierta, setAbierta] = useState(0);

  return (
    <section id="faqs" className="bg-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <div className="eco-container">
        <div className="eco-block">
          <BlockHead num="04" label="Información general" title="Preguntas frecuentes" />

          <div>
            <Reveal as="dl" className="border-t border-eco-line">
              {PREGUNTAS.map((item, index) => {
                const estaAbierta = abierta === index;

                return (
                  <div key={item.pregunta} className="border-b border-eco-line">
                    <dt>
                      <button
                        type="button"
                        onClick={() => setAbierta(estaAbierta ? null : index)}
                        aria-expanded={estaAbierta}
                        aria-controls={`faq-respuesta-${index}`}
                        className="group grid w-full grid-cols-[3rem_1fr_auto] items-baseline gap-x-4 py-6 text-left"
                      >
                        <span className="eco-meta tabular-nums text-eco-gold">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span
                          className={`text-lg font-light leading-snug transition-colors sm:text-2xl ${
                            estaAbierta ? "text-eco-gold" : "text-eco-fg group-hover:text-eco-gold2"
                          }`}
                        >
                          {item.pregunta}
                        </span>
                        <span className="self-center text-eco-gold">
                          {estaAbierta ? (
                            <Minus className="h-4 w-4" />
                          ) : (
                            <Plus className="h-4 w-4" />
                          )}
                        </span>
                      </button>
                    </dt>

                    <dd
                      id={`faq-respuesta-${index}`}
                      hidden={!estaAbierta}
                      className="eco-body max-w-[40em] pb-7 pl-16 pr-8 text-eco-muted"
                    >
                      {item.respuesta}
                    </dd>
                  </div>
                );
              })}
            </Reveal>

            <Reveal className="mt-12 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-8">
              <p className="eco-meta text-eco-muted">¿Tienes otra consulta?</p>
              <EcoCta
                href={whatsappLink(
                  landingMessage("Tengo una consulta sobre sus productos:")
                )}
                target="_blank"
                rel="noopener noreferrer"
                variant="line"
                icon={FaWhatsapp}
              >
                Consultar por WhatsApp
              </EcoCta>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Faqs;
