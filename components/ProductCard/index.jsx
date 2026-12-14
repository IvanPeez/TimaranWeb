import React, { useState } from "react";
import Modal from "../Modal/Modal";
import { FaWhatsapp } from "react-icons/fa";
import { landingMessage, whatsappLink } from "../../utils/contacto";
import { EcoCta, Reveal } from "../Eco/Eco";

// Tarjeta de kit al estilo de los envases de Ecosistema: línea fina arriba,
// imagen recta, nombre fino y la acción como texto dorado.
const ProductCard = ({ name, imageFull, fullDescription, description, index = 0 }) => {
  const [modalOpen, setModalOpen] = useState(false);
  const numero = String(index + 1).padStart(2, "0");

  return (
    <Reveal
      delay={index * 0.08}
      className="eco-zoom flex flex-col gap-3 border-t border-eco-line pt-4 text-left"
    >
      <span className="eco-meta tabular-nums text-eco-gold">{numero}</span>

      <div className="aspect-[4/5] w-full overflow-hidden bg-eco-bg2">
        <img
          className="h-full w-full object-cover"
          src={imageFull}
          alt={name}
          loading="lazy"
          decoding="async"
        />
      </div>

      <h3 className="eco-h3 mt-2 font-light text-eco-fg">{name}</h3>
      <p className="flex-1 text-sm leading-relaxed text-eco-muted">{description}</p>

      <EcoCta variant="text" onClick={() => setModalOpen(true)} className="self-start">
        Ver contenido
      </EcoCta>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)}>
        <div className="grid gap-8 text-left md:grid-cols-2 md:items-center">
          <div className="aspect-[4/5] overflow-hidden bg-eco-bg2 md:aspect-auto md:h-[28rem]">
            <img className="h-full w-full object-cover" src={imageFull} alt={name} />
          </div>

          <div>
            <p className="eco-meta text-eco-gold">Kit {numero}</p>
            <h2 className="eco-h2 mt-3 text-eco-fg">{name}</h2>

            <ul className="mt-6 border-t border-eco-line text-sm text-eco-fg/85">
              {fullDescription
                .split("\n")
                .map((linea) => linea.trim())
                .filter(Boolean)
                .map((linea) => (
                  <li key={linea} className="border-b border-eco-line py-2.5">
                    {linea}
                  </li>
                ))}
            </ul>

            <EcoCta
              href={whatsappLink(
                landingMessage(
                  `Solicito información de precio y disponibilidad del *${name}*.`
                )
              )}
              target="_blank"
              rel="noopener noreferrer"
              variant="solid"
              icon={FaWhatsapp}
              className="mt-8"
            >
              Cotizar este kit
            </EcoCta>
            <p className="mt-3 text-xs text-eco-muted">
              Te atenderá un asesor comercial.
            </p>
          </div>
        </div>
      </Modal>
    </Reveal>
  );
};

export default ProductCard;
