/** Configuração do Tailwind CSS — identidade visual do Fluxo */
module.exports = {
  content: ["./index.html"],
  theme: {
    extend: {
      colors: {
        marinho: {
          900: "#0B1B32",
          800: "#12284A",
          700: "#1B3A66",
        },
        menta: {
          500: "#10B981",
          400: "#34D399",
          100: "#D1FAE5",
        },
        coral: {
          500: "#F43F5E",
          100: "#FFE4E6",
        },
        areia: "#F4F6FA",
      },
      borderRadius: {
        card: "1.25rem",
      },
    },
  },
  plugins: [],
};
