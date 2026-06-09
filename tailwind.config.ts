import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#07070a",
        mist: "#eef2ff",
        glass: "rgba(255, 255, 255, 0.08)",
        coral: "#ff6b6b",
        mint: "#5eead4",
        lemon: "#facc15",
        orchid: "#d946ef",
        skyglow: "#38bdf8"
      },
      boxShadow: {
        glow: "0 24px 90px rgba(94, 234, 212, 0.16)",
        panel: "0 18px 70px rgba(0, 0, 0, 0.32)"
      },
      backgroundImage: {
        "radial-lift":
          "radial-gradient(circle at 12% 18%, rgba(94,234,212,.22), transparent 32%), radial-gradient(circle at 72% 8%, rgba(255,107,107,.18), transparent 30%), radial-gradient(circle at 86% 78%, rgba(250,204,21,.15), transparent 34%)"
      }
    }
  },
  plugins: []
};

export default config;
