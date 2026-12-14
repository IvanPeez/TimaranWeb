/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./{src,pages,components,utils}/**/*.{js,ts,jsx,tsx}",
  ],
  // Variantes de EcoCta (components/Eco/Eco.jsx): se arman con `eco-cta--${variant}`
  // y el escáner de Tailwind no las ve, así que se conservan a mano.
  safelist: ["eco-cta--line", "eco-cta--solid", "eco-cta--text", "eco-cta--lg"],
  theme: {
    
    extend: {
      fontFamily:{
        // Clash Grotesk es la voz de Ecosistema; generalSans apunta a ella para que
        // las vistas que aún usan esa clase hereden la misma tipografía.
        clash: ['"Clash Grotesk"', 'system-ui', 'sans-serif'],
        generalSans: ['"Clash Grotesk"', 'system-ui', 'sans-serif'],
        title: ['"Baskervville"', 'serif'],
        titleAlt: ['"Bodoni Moda"', 'serif'],
      },
      colors: {
        primary: "#2F3148",  // Color negro corporativo
        secondary: "#FFD700", // Color blanco corporativo
        linkColor: "#4286F4",    // Color dorado (ejemplo)
        grayDark: "#4C4C4C",
        grayLight: "#CDCDCD",
        // Paleta del catálogo de esencias, alineada con el dorado de Ecosistema
        champagne: {
          DEFAULT: "#C9A961",
          light: "#E6D3A3",
          dark: "#A2814A",
        },
        eco: {
          bg: "#0A0A0A",
          bg2: "#141414",
          fg: "#F2F0EB",
          muted: "#8C8A85",
          line: "rgb(242 240 235 / 0.16)",
          gold: "#C9A961",
          gold2: "#E6D3A3",
        },
        ink: {
          DEFAULT: "#0A0A0A",
          soft: "#111113",
          card: "#17171A",
          line: "#26262B",
        },
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "tray-in": {
          "0%": { opacity: "0", transform: "translateY(100%)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.5s ease-out both",
        "tray-in": "tray-in 0.35s cubic-bezier(0.16, 1, 0.3, 1) both",
      },
    },
  },
  plugins: [require("tailwind-scrollbar")],
}

