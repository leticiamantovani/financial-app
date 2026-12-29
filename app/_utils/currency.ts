export const formatCurrency = (value: number) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "BRL",
  }).format(value);
};

/** Separa sinal, inteiros e centavos para compor valores em destaque. */
export const splitCurrency = (value: number) => {
  const [integer, cents] = new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
    .format(Math.abs(value))
    .split(".");

  return { negative: value < 0, integer, cents };
};
