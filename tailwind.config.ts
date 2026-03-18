import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: { clash: ["'Clash Grotesk'", "sans-serif"] },
      colors: {
        ink:   "#0A0A0A",
        chalk: "#F7F4EF",
        bone:  "#EDE7DC",
        sand:  "#D6C9B6",
        taupe: "#A8998A",
        stone: "#6E6560",
        mist:  "#F2EDE6",
      },
    },
  },
  plugins: [],
};
export default config;
