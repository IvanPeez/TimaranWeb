import React from "react";
import { Link } from "react-router-dom";
import { Link as ScrollLink } from "react-scroll";
import { FaWhatsapp } from "react-icons/fa";
import logoFooter from "../../resources/SVG/logoFull.svg";
import {
  advisorMessage,
  WHATSAPP_DISPLAY,
  whatsappLink,
} from "../../utils/contacto";
import { EcoCta, GoldRule, Reveal } from "../Eco/Eco";

const enlace = "eco-link cursor-pointer text-eco-fg/70";

const Footer = () => {
  return (
    <footer id="contacto" className="border-t border-eco-line bg-ink text-left text-eco-fg">
      <div className="eco-container">
        {/* Cierre: el lema grande y la invitación a cotizar, como en Ecosistema */}
        <div className="grid gap-10 py-24 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <Reveal as="p" className="eco-meta text-eco-gold">
              Distribuciones Timaran
            </Reveal>
            <Reveal as="p" delay={0.08} className="eco-h1 mt-5 max-w-[10ch]">
              Consume más esencia
            </Reveal>
          </div>
          <Reveal delay={0.16}>
            <EcoCta
              href={whatsappLink(advisorMessage())}
              target="_blank"
              rel="noopener noreferrer"
              variant="solid"
              size="lg"
              icon={FaWhatsapp}
            >
              Contactar por WhatsApp
            </EcoCta>
          </Reveal>
        </div>

        <GoldRule inView className="w-full" />

        <div className="grid grid-cols-1 gap-12 py-16 md:grid-cols-3">
          {/* Marca */}
          <div className="flex flex-col gap-5">
            <Link to="/" aria-label="Inicio">
              <img src={logoFooter} alt="Distribuciones Timarán" className="w-28" />
            </Link>
            <p className="max-w-xs text-sm text-eco-muted">
              Insumos para perfumería fina: esencias, envases, alcohol,
              fijadores y maquinaria.
            </p>
          </div>

          {/* Navegación */}
          <div>
            <h3 className="eco-meta mb-5 text-eco-gold">Explora</h3>
            <ul className="flex flex-col items-start gap-2.5 text-sm">
              <li>
                <ScrollLink to="home" smooth={true} duration={500} offset={-70} className={enlace}>
                  Inicio
                </ScrollLink>
              </li>
              <li>
                <Link to="/esencias" className={enlace}>
                  Catálogo de esencias
                </Link>
              </li>
              <li>
                <Link to="/envases" className={enlace}>
                  Insumos y envases
                </Link>
              </li>
              <li>
                <Link to="/esencias/pdf" className={enlace}>
                  Catálogo en PDF
                </Link>
              </li>
              <li>
                <a href={`${import.meta.env.BASE_URL}ecosistema/`} className={enlace}>
                  Ecosistema
                </a>
              </li>
              <li>
                <ScrollLink to="faqs" smooth={true} duration={500} offset={-70} className={enlace}>
                  Preguntas frecuentes
                </ScrollLink>
              </li>
              <li>
                <ScrollLink to="nosotros" smooth={true} duration={500} offset={-70} className={enlace}>
                  Nosotros
                </ScrollLink>
              </li>
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h3 className="eco-meta mb-5 text-eco-gold">Contáctanos</h3>
            <ul className="flex flex-col items-start gap-2.5 text-sm text-eco-fg/70">
              <li>
                <a href="mailto:distribucionestimaran7@gmail.com" className={enlace}>
                  distribucionestimaran7@gmail.com
                </a>
              </li>
              <li>{WHATSAPP_DISPLAY} · 300 7625437 · 300 6585835</li>
              <li>Cra. 5 # 36A-36 B/ Las Delicias — Cali, Colombia</li>
            </ul>
          </div>
        </div>

        <div className="eco-meta flex flex-col justify-between gap-2 border-t border-eco-line py-6 text-eco-muted sm:flex-row">
          <span>© {new Date().getFullYear()} Distribuciones Timaran</span>
          <span>Todos los derechos reservados</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
