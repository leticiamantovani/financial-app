import { Outfit } from "next/font/google";

// A mesma construção do wordmark de finance.ai: geométrica, "a" de um andar,
// ligadura "fi", terminais horizontais. O peso 500 é o do logotipo; os pesos
// finos (200–300) dão o contraste nos números e títulos grandes.
export const outfit = Outfit({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--font-outfit",
});

export const fontVariables = outfit.variable;
