import React, { useEffect } from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import { X } from "lucide-react";

const Modal = ({ isOpen, onClose, children }) => {
  // Escape cierra y el fondo no se desplaza mientras está abierto.
  useEffect(() => {
    if (!isOpen) return undefined;

    const alTeclear = (event) => {
      if (event.key === "Escape") onClose();
    };
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", alTeclear);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", alTeclear);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  // En el body: las tarjetas que lo abren llevan transform (la animación de
  // entrada) y eso encerraría a un hijo fixed dentro de la tarjeta.
  return createPortal(
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      data-lenis-prevent
      onClick={onClose}
    >
      {/* Sin exit: el modal se desmonta de golpe al no estar envuelto en
          AnimatePresence, así que animar la salida no haría nada. */}
      <motion.div
        role="dialog"
        aria-modal="true"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        onClick={(event) => event.stopPropagation()}
        className="relative max-h-[90svh] w-full max-w-[56rem] overflow-y-auto border border-eco-line bg-eco-bg2 p-5 text-eco-fg sm:p-8"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar"
          className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center border border-eco-line bg-eco-bg2 text-eco-fg/80 transition-colors hover:border-eco-fg hover:text-eco-fg"
        >
          <X size={18} />
        </button>

        {children}
      </motion.div>
    </div>,
    document.body
  );
};

export default Modal;
