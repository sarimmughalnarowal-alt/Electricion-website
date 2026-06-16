/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        yellow: {
          electric: "#FFD700",
        },
        charcoal: {
          deep: "#1A1A2E",
        },
        blue: {
          electric: "#00D4FF",
        },
        bg: {
          dark: "#0D0D1A",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Bebas Neue", "sans-serif"],
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4,0,0.6,1) infinite",
        "spin-slow": "spin 8s linear infinite",
        "bounce-slow": "bounce 2s infinite",
        glow: "glow 2s ease-in-out infinite alternate",
        "slide-up": "slideUp 0.6s ease-out",
        "fade-in": "fadeIn 0.8s ease-out",
        "counter-up": "counterUp 2s ease-out",
      },
      keyframes: {
        glow: {
          "0%": { boxShadow: "0 0 5px #FFD700, 0 0 10px #FFD700" },
          "100%": { boxShadow: "0 0 20px #FFD700, 0 0 40px #FFD700, 0 0 60px #FFD700" },
        },
        slideUp: {
          "0%": { transform: "translateY(30px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-electric":
          "linear-gradient(135deg, #0D0D1A 0%, #1A1A2E 50%, #0D0D1A 100%)",
      },
      boxShadow: {
        electric: "0 0 20px rgba(255,215,0,0.4), 0 0 40px rgba(255,215,0,0.2)",
        "electric-blue": "0 0 20px rgba(0,212,255,0.4), 0 0 40px rgba(0,212,255,0.2)",
        glass: "0 8px 32px 0 rgba(0,0,0,0.37)",
      },
      backdropBlur: {
        xs: "2px",
      },
    },
  },
  plugins: [],
};
